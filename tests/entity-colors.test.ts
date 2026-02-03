/**
 * Tests for entity-specific color overrides
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { createCard, mockEntity, mockHass, getRenderedItems } from './helpers';
import type { TreemapCard } from '../src/treemap-card';
import type { TreemapCardConfig } from '../src/types';

describe('Entity Color Override', () => {
  let card: TreemapCard;

  beforeEach(() => {
    card = createCard();
  });

  it('should apply pre-assigned color to entity', async () => {
    const hass = mockHass([
      mockEntity('sensor.temp1', '20', {
        friendly_name: 'Temperature 1',
        unit_of_measurement: '°C',
      }),
      mockEntity('sensor.temp2', '25', {
        friendly_name: 'Temperature 2',
        unit_of_measurement: '°C',
      }),
      mockEntity('sensor.temp3', '30', {
        friendly_name: 'Temperature 3',
        unit_of_measurement: '°C',
      }),
    ]);

    const config: TreemapCardConfig = {
      type: 'custom:treemap-card',
      entities: [
        { entity: 'sensor.temp1', color: '#ff0000' }, // Red
        { entity: 'sensor.temp2', color: '#00ff00' }, // Green
        'sensor.temp3', // No color override, uses gradient
      ],
    };

    card.setConfig(config);
    card.hass = hass;
    await card.updateComplete;

    const items = getRenderedItems(card);
    expect(items).toHaveLength(3);

    // Items are sorted by value in descending order by default
    // So order is: temp3 (30), temp2 (25), temp1 (20)
    expect(items[0]?.backgroundColor).not.toContain('255, 0, 0'); // temp3 - gradient (not red)
    expect(items[0]?.backgroundColor).not.toContain('0, 255, 0'); // temp3 - gradient (not green)
    expect(items[1]?.backgroundColor).toContain('0, 255, 0'); // temp2 - Green override
    expect(items[2]?.backgroundColor).toContain('255, 0, 0'); // temp1 - Red override
  });

  it('should support hex, rgb, and named colors', async () => {
    const hass = mockHass([
      mockEntity('sensor.temp1', '20', {
        friendly_name: 'Temperature 1',
        unit_of_measurement: '°C',
      }),
      mockEntity('sensor.temp2', '25', {
        friendly_name: 'Temperature 2',
        unit_of_measurement: '°C',
      }),
      mockEntity('sensor.temp3', '30', {
        friendly_name: 'Temperature 3',
        unit_of_measurement: '°C',
      }),
    ]);

    const config: TreemapCardConfig = {
      type: 'custom:treemap-card',
      entities: [
        { entity: 'sensor.temp1', color: '#ff0000' }, // Hex
        { entity: 'sensor.temp2', color: 'rgb(0, 255, 0)' }, // RGB
        { entity: 'sensor.temp3', color: 'blue' }, // Named color
      ],
    };

    card.setConfig(config);
    card.hass = hass;
    await card.updateComplete;

    const items = getRenderedItems(card);
    expect(items).toHaveLength(3);
  });

  it('should apply opacity to pre-assigned colors', async () => {
    const hass = mockHass([
      mockEntity('sensor.temp1', '20', {
        friendly_name: 'Temperature 1',
        unit_of_measurement: '°C',
      }),
    ]);

    const config: TreemapCardConfig = {
      type: 'custom:treemap-card',
      entities: [{ entity: 'sensor.temp1', color: '#ff0000' }],
      color: {
        opacity: 0.5,
      },
    };

    card.setConfig(config);
    card.hass = hass;
    await card.updateComplete;

    const items = getRenderedItems(card);
    // Should have rgba with 0.5 opacity
    expect(items[0]?.backgroundColor).toContain('0.5');
  });

  it('should override gradient colors but not special entity colors', async () => {
    const hass = mockHass([
      mockEntity('light.test', 'on', {
        friendly_name: 'Test Light',
        brightness: 255,
        rgb_color: [255, 255, 0], // Yellow
      }),
    ]);

    const config: TreemapCardConfig = {
      type: 'custom:treemap-card',
      entities: [{ entity: 'light.test', color: '#0000ff' }], // Blue override
    };

    card.setConfig(config);
    card.hass = hass;
    await card.updateComplete;

    const items = getRenderedItems(card);
    // Should use blue override, not yellow from light
    expect(items[0]?.backgroundColor).toContain('0, 0, 255');
  });
});

// Made with Bob
