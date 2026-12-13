// Source comment. Editing it updates the explanation only.
// Show the selected point and history on the native map. The latitude and longitude deltas control the initial zoom.

// Imports bindings from react-native-maps. Changing the module or bindings must match the library’s exports and SDK version.
import MapView, { Marker } from 'react-native-maps';
// Imports bindings from ./api. Changing these bindings changes which components or helpers are available in this file.
import type { Checkin } from './api';

// Defines CheckinMap. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function CheckinMap({ checkins, selected }: { checkins: Checkin[]; selected: Checkin }) {
  // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
  return <MapView
    // Key sets identity used for React reconciliation. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    key={selected.id}
    // AccessibilityLabel sets name announced to assistive technology. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    accessibilityLabel="Peta riwayat lokasi trip"
    // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    style={{ height: 270, borderRadius: 12 }}
    // Assigns initialRegion from the expression shown. Edits change the value passed to later logic in this scope.
    initialRegion={{ latitude: Number(selected.latitude), longitude: Number(selected.longitude), latitudeDelta: 0.035, longitudeDelta: 0.035 }}>
    {/* Key sets identity used for React reconciliation. Changing the assigned value changes the corresponding UI, interaction, or data shown. */}
    {checkins.map(point => <Marker key={point.id}
      // Assigns coordinate from the expression shown. Edits change the value passed to later logic in this scope.
      coordinate={{ latitude: Number(point.latitude), longitude: Number(point.longitude) }}
      // Title sets heading or button text. Changing the assigned value changes the corresponding UI, interaction, or data shown.
      title={point.note} description={point.created_at} />)}
  {/* Closes this JSX element. Moving its closing tag changes which children are inside it and therefore changes the component hierarchy. */}
  </MapView>;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
