/*
 * SPDX-FileCopyrightText: 2025 SAP SE or an SAP affiliate company and ui-frontend contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { type CSSProperties } from 'react';

import { type IconData, getIconDataSync } from '@ui5/webcomponents-base/dist/asset-registries/Icons.js';
import cx from 'clsx';

import styles from './Icon.module.css';

export type IconDesign =
  'Default' | 'Positive' | 'Critical' | 'Negative' | 'Information' | 'Neutral' | 'NonInteractive';

export interface IconProps {
  /** SAP icon name, e.g. "add" or the full module path like "SAP-icons-v5/add" */
  name: string | undefined;
  accessibleName?: string;
  className?: string;
  'data-cy'?: string;
  'data-testid'?: string;
  design?: IconDesign;
  /**
   * Shows the accessibleName as a native browser tooltip on hover via the HTML `title` attribute.
   * Note: the Button component has a richer tooltip via the tooltip prop.
   */
  showTooltip?: boolean;
  slot?: string;
  style?: CSSProperties;
}

export function Icon({
  name,
  accessibleName,
  className,
  'data-cy': dataCy,
  'data-testid': dataTestId,
  design = 'Default',
  showTooltip,
  slot,
  style,
}: IconProps) {
  const iconData = name ? (getIconDataSync(name) as IconData | undefined) : undefined;

  if (!iconData || !('pathData' in iconData) || !iconData.pathData) return null;
  const paths = Array.isArray(iconData.pathData) ? iconData.pathData : [iconData.pathData as string];
  const viewBox = iconData.viewBox ?? '0 0 512 512';

  return (
    <span
      aria-hidden={accessibleName ? undefined : true}
      aria-label={accessibleName}
      className={cx(styles.icon, design !== 'Default' && styles[`design${design}`], className)}
      data-cy={dataCy}
      data-name={name}
      data-testid={dataTestId}
      role={accessibleName ? 'img' : undefined}
      slot={slot}
      style={style}
      title={showTooltip && accessibleName ? accessibleName : undefined}
    >
      <svg fill="currentColor" viewBox={viewBox}>
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
    </span>
  );
}
