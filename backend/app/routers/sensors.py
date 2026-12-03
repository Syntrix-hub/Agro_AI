from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from datetime import datetime, timezone
from app.database.session import get_db
from app.models.models import Sensor, SensorReading, Farm, User, PumpController
from app.schemas.schemas import (
    SensorOut,
    SensorReadingCreate,
    HardwareTelemetryIn,
    HardwareDeviceBindIn,
)
from app.utils.auth import get_current_user

router = APIRouter(prefix="/api/sensors", tags=["Sensors"])

TELEMETRY_SENSOR_MAP = [
    ("soil_moisture", "moisture", "Soil Moisture Node", "%"),
    ("temperature", "temp", "Air Temperature Node", "°C"),
    ("humidity", "humidity", "Air Humidity Node", "%"),
    ("soil_temperature", "soil_temp", "Soil Temperature Node", "°C"),
]


def _resolve_target_farm(payload: HardwareTelemetryIn, db: Session) -> Farm:
    """Resolve the target farm from farm_id or bound device_id."""
    if payload.farm_id is not None and payload.farm_id > 0:
        farm = db.query(Farm).filter(Farm.id == payload.farm_id).first()
        if not farm:
            raise HTTPException(status_code=404, detail=f"Farm {payload.farm_id} not found")
        return farm

    device_id = (payload.device_id or "").strip()
    if device_id:
        farm = (
            db.query(Farm)
            .filter(func.lower(Farm.iot_device_id) == device_id.lower())
            .first()
        )
        if farm:
            return farm

        pump = (
            db.query(PumpController)
            .filter(func.lower(PumpController.device_id) == device_id.lower())
            .first()
        )
        if pump:
            farm = db.query(Farm).filter(Farm.id == pump.farm_id).first()
            if farm:
                return farm

        raise HTTPException(
            status_code=404,
            detail=(
                f"No farm bound to device_id '{device_id}'. "
                "Open Sensors -> Hardware Setup in the dashboard and bind this Device ID to your farm."
            ),
        )

    raise HTTPException(
        status_code=400,
        detail="Provide either device_id or farm_id in telemetry payload.",
    )


@router.get("/{farm_id}", response_model=List[SensorOut])
def get_farm_sensors(farm_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    farm = db.query(Farm).filter(Farm.id == farm_id, Farm.user_id == current_user.id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm not found")

    sensors = db.query(Sensor).filter(Sensor.farm_id == farm.id).all()
    
    if not sensors:
        # Auto initialize sensors if none exist
        sensors_to_create = [
            ("Soil Moisture Node", "moisture", "%", 42.0, "Online"),
            ("Air Temperature Node", "temp", "°C", 27.5, "Online"),
            ("Air Humidity Node", "humidity", "%", 68.0, "Online"),
            ("Soil Temperature Node", "soil_temp", "°C", 24.0, "Online"),
            ("Soil pH Probe", "ph", "pH", farm.soil_ph or 6.5, "Online"),
            ("Soil NPK Sensor", "npk", "mg/kg", farm.nitrogen or 140.0, "Online"),
            ("Water Tank Level", "tank", "%", 85.0, "Online")
        ]
        for s_name, s_type, s_unit, s_val, s_status in sensors_to_create:
            sensor_obj = Sensor(
                farm_id=farm.id,
                name=s_name,
                sensor_type=s_type,
                unit=s_unit,
                current_value=s_val,
                status=s_status
            )
            db.add(sensor_obj)
        db.commit()
        sensors = db.query(Sensor).filter(Sensor.farm_id == farm.id).all()

    # Return genuine persisted telemetry without fake random mutation
    return sensors


@router.get("/{farm_id}/history")
def get_farm_sensor_history(
    farm_id: int,
    limit: int = 30,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Returns chronological sensor telemetry history and live hardware connection state for a farm."""
    farm = db.query(Farm).filter(Farm.id == farm_id, Farm.user_id == current_user.id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm not found")

    safe_limit = max(1, min(limit, 100))
    raw_readings = (
        db.query(SensorReading)
        .filter(SensorReading.farm_id == farm.id)
        .order_by(SensorReading.timestamp.desc())
        .limit(safe_limit * 4)
        .all()
    )

    # Group readings sent within the same 2-second batch into chart-ready points
    buckets: List[Dict[str, Any]] = []
    for r in reversed(raw_readings):
        ts = r.timestamp
        if ts.tzinfo is None:
            ts = ts.replace(tzinfo=timezone.utc)
        ts_sec = int(ts.timestamp())
        if not buckets or abs(ts_sec - buckets[-1]["_ts_sec"]) > 2:
            local_ts = ts.astimezone()
            buckets.append(
                {
                    "_ts_sec": ts_sec,
                    "timestamp": ts.isoformat(),
                    "time": local_ts.strftime("%d %b, %I:%M:%S %p"),
                    "date_time": local_ts.strftime("%d %b %Y, %I:%M:%S %p"),
                }
            )
        buckets[-1][r.reading_type] = round(float(r.value), 2)

    history = [{k: v for k, v in b.items() if k != "_ts_sec"} for b in buckets[-safe_limit:]]

    pump = db.query(PumpController).filter(PumpController.farm_id == farm.id).first()
    last_hw_reading: Optional[SensorReading] = raw_readings[0] if raw_readings else None
    last_seen_dt = last_hw_reading.timestamp if last_hw_reading else None
    if last_seen_dt and last_seen_dt.tzinfo is None:
        last_seen_dt = last_seen_dt.replace(tzinfo=timezone.utc)

    is_recent = False
    if last_seen_dt is not None:
        is_recent = (datetime.now(timezone.utc) - last_seen_dt).total_seconds() <= 120

    return {
        "farm_id": farm.id,
        "iot_device_id": farm.iot_device_id,
        "hardware_connected": bool((pump and pump.hardware_connected) or is_recent),
        "last_hardware_seen": last_seen_dt.isoformat() if last_seen_dt else None,
        "history": history,
    }


@router.post("/{farm_id}/bind-device")
def bind_hardware_device(
    farm_id: int,
    body: HardwareDeviceBindIn,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Binds or unbinds an ESP32 device_id to a farm owned by the current user."""
    farm = db.query(Farm).filter(Farm.id == farm_id, Farm.user_id == current_user.id).first()
    if not farm:
        raise HTTPException(status_code=404, detail="Farm not found")

    cleaned = (body.device_id or "").strip() or None
    if cleaned:
        conflict = (
            db.query(Farm)
            .filter(func.lower(Farm.iot_device_id) == cleaned.lower(), Farm.id != farm.id)
            .first()
        )
        if conflict:
            if conflict.user_id != current_user.id:
                raise HTTPException(
                    status_code=409,
                    detail=f"Device ID '{cleaned}' is already registered to another user's farm.",
                )
            conflict.iot_device_id = None

    farm.iot_device_id = cleaned
    pump = db.query(PumpController).filter(PumpController.farm_id == farm.id).first()
    if pump and cleaned:
        pump.device_id = cleaned

    db.commit()
    db.refresh(farm)
    return {
        "status": "success",
        "farm_id": farm.id,
        "iot_device_id": farm.iot_device_id,
    }


@router.post("/esp32/telemetry")
def receive_esp32_telemetry(payload: HardwareTelemetryIn, db: Session = Depends(get_db)):
    """
    Unified telemetry ingestion endpoint for ESP32 hardware (DHT22, DS18B20, Soil Moisture).
    Matches the JSON payload posted by hardware_project_code.ino.
    """
    farm = _resolve_target_farm(payload, db)
    now = datetime.now(timezone.utc)
    device_label = (payload.device_id or farm.iot_device_id or "ESP32-DEVKIT-V1").strip()

    existing_sensors = {
        s.sensor_type: s
        for s in db.query(Sensor).filter(Sensor.farm_id == farm.id).all()
    }

    updated_sensors: List[Dict[str, Any]] = []
    fields_set = payload.model_fields_set

    for field_name, sensor_type, default_name, unit in TELEMETRY_SENSOR_MAP:
        val = getattr(payload, field_name)
        sensor = existing_sensors.get(sensor_type)

        if val is not None:
            numeric_val = round(float(val), 2)
            if sensor is None:
                sensor = Sensor(
                    farm_id=farm.id,
                    name=default_name,
                    sensor_type=sensor_type,
                    model=device_label,
                    status="Online",
                    current_value=numeric_val,
                    unit=unit,
                    last_updated=now,
                )
                db.add(sensor)
                db.flush()
                existing_sensors[sensor_type] = sensor
            else:
                sensor.current_value = numeric_val
                sensor.status = "Online"
                sensor.model = device_label
                sensor.last_updated = now

            db.add(
                SensorReading(
                    sensor_id=sensor.id,
                    farm_id=farm.id,
                    reading_type=sensor_type,
                    value=numeric_val,
                    unit=sensor.unit,
                    timestamp=now,
                )
            )
            updated_sensors.append(
                {
                    "sensor_id": sensor.id,
                    "sensor_type": sensor_type,
                    "value": numeric_val,
                    "unit": sensor.unit,
                    "status": "Online",
                }
            )
        elif field_name in fields_set and sensor is not None:
            sensor.status = "Warning"
            sensor.model = device_label
            sensor.last_updated = now

    pump = db.query(PumpController).filter(PumpController.farm_id == farm.id).first()
    if pump:
        pump.hardware_connected = True
        pump.is_simulated = False
        pump.last_updated = now
        if payload.device_id:
            pump.device_id = device_label

    db.commit()

    return {
        "status": "success",
        "farm_id": farm.id,
        "farm_name": farm.name,
        "device_id": device_label,
        "updated_sensors": updated_sensors,
        "irrigation_required": payload.irrigation_required,
        "pump_status": payload.pump_status or ("ON" if payload.irrigation_required else "OFF" if payload.irrigation_required is False else None),
        "received_at": now.isoformat(),
    }


@router.post("/readings")
def receive_hardware_sensor_reading(reading_in: SensorReadingCreate, db: Session = Depends(get_db)):
    """
    Endpoint for physical ESP32 / Arduino / LoRaWAN gateways to post telemetry data.
    """
    sensor = db.query(Sensor).filter(Sensor.id == reading_in.sensor_id).first()
    if not sensor:
        raise HTTPException(status_code=404, detail="Sensor device not found")

    sensor.current_value = reading_in.value
    sensor.last_updated = datetime.now(timezone.utc)
    sensor.status = "Online"

    new_reading = SensorReading(
        sensor_id=sensor.id,
        farm_id=reading_in.farm_id,
        reading_type=reading_in.reading_type,
        value=reading_in.value,
        unit=reading_in.unit
    )
    db.add(new_reading)
    db.commit()

    return {"status": "success", "sensor_id": sensor.id, "current_value": sensor.current_value}
