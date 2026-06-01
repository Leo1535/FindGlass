/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TrackableTag {
  id: string;
  name: string;
  icon: 'glasses' | 'key' | 'wallet' | 'briefcase' | 'dog' | 'heart' | 'smartphone' | 'compass';
  batteryLevel: number; // 0-100
  isConnected: boolean;
  latitude: number; // For map representation
  longitude: number; // For map representation
  lastSeenAddress: string;
  distanceMetres: number; // Mock distance from user
  createdAt: string;
}

export type ActiveTab = 'dashboard' | 'map' | 'about';
