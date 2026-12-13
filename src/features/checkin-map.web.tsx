// Source comment. Editing it updates the explanation only.
// Embed an OpenStreetMap view on web. The bounding box sets the initial viewport and the selected point controls the marker.

// Imports bindings from ./api. Changing these bindings changes which components or helpers are available in this file.
import type { Checkin } from './api';

// Defines CheckinMap. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
export default function CheckinMap({ selected }: { checkins: Checkin[]; selected: Checkin }) {
  // Assigns latitude from the expression shown. Edits change the value passed to later logic in this scope.
  const latitude = Number(selected.latitude);
  // Assigns longitude from the expression shown. Edits change the value passed to later logic in this scope.
  const longitude = Number(selected.longitude);
  // Assigns bounds from the expression shown. Edits change the value passed to later logic in this scope.
  const bounds = [longitude - 0.0175, latitude - 0.0175, longitude + 0.0175, latitude + 0.0175];
  // Assigns url from the expression shown. Edits change the value passed to later logic in this scope.
  const url = 'https://www.openstreetmap.org/export/embed.html?layer=mapnik&bbox=' +
    // join inserts the specified separator between entries. Changing its input, options or callback changes the corresponding result.
    encodeURIComponent(bounds.join(',')) + '&marker=' + encodeURIComponent(latitude + ',' + longitude);
  // Title sets heading or button text. loading sets condition that shows a spinner. Changing the assigned value changes the corresponding UI, interaction, or data shown.
  return <iframe title="Peta lokasi trip · OpenStreetMap" src={url} loading="lazy"
    // Style sets visual and layout rules applied to the element. Changing the assigned value changes the corresponding UI, interaction, or data shown.
    style={{ height: 270, width: '100%', border: 0, borderRadius: 12 }} />;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
