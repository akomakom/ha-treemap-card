# Entity Color Override

## Overview

You can now assign pre-defined colors to individual entities, overriding the automatic gradient-based coloring. This is useful when you want specific entities to always have the same color regardless of their values.

## Configuration

Use the object format for entities and add a `color` parameter:

```yaml
type: custom:treemap-card
entities:
  - entity: sensor.temperature_living_room
    name: Living Room
    color: '#ff0000' # Red
  - entity: sensor.temperature_bedroom
    name: Bedroom
    color: '#00ff00' # Green
  - entity: sensor.temperature_kitchen
    name: Kitchen
    color: '#0000ff' # Blue
  - sensor.temperature_bathroom # No color override, uses gradient
```

## Color Formats

The `color` parameter supports multiple formats:

- **Hex colors**: `#ff0000`, `#00ff00`, `#0000ff`
- **RGB colors**: `rgb(255, 0, 0)`, `rgb(0, 255, 0)`
- **RGBA colors**: `rgba(255, 0, 0, 0.5)`
- **Named colors**: `red`, `green`, `blue`, etc.

## Behavior

- Pre-assigned colors **override** the gradient color calculation
- Pre-assigned colors **override** light entity colors
- Pre-assigned colors **override** climate HVAC action colors
- The global `color.opacity` setting still applies to pre-assigned colors
- Unavailable entities still use the unavailable color unless overridden

## Examples

### Mixed Configuration

```yaml
type: custom:treemap-card
entities:
  - entity: light.living_room
    color: '#fbbf24' # Always amber, regardless of brightness
  - entity: climate.bedroom
    color: '#3b82f6' # Always blue, regardless of HVAC action
  - sensor.power_* # Wildcards work, uses gradient colors
color:
  opacity: 0.8 # Applies to all colors including overrides
```

### With Names and Icons

```yaml
type: custom:treemap-card
entities:
  - entity: sensor.cpu_usage
    name: CPU
    icon: mdi:cpu-64-bit
    color: '#ef4444' # Red
  - entity: sensor.memory_usage
    name: RAM
    icon: mdi:memory
    color: '#3b82f6' # Blue
  - entity: sensor.disk_usage
    name: Disk
    icon: mdi:harddisk
    color: '#10b981' # Green
```

## Notes

- This feature is **YAML-only**. The visual editor does not support per-entity object configurations.
- Colors are applied at render time, so changing the color in the config will immediately update the card.
- Pre-assigned colors take highest priority in the color determination logic.
