# Configuration

## Precedence

Browser website access controls where the detector can run. Global pause takes precedence over the current host’s pause setting.

## Local settings

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | Boolean | `false` | `true` pauses redirects everywhere. |
| `paused` | Object | `{}` | A host mapped to `true` pauses redirects on that host. |

The popup stores both settings in browser extension local storage. Only the Boolean value `true` activates a pause.

## Example

On `www.noracooks.com`, open the toolbar popup and choose **Pause on this site**. The site stays paused when you toggle **Pause everywhere** and later choose **Resume everywhere**. Choose **Resume on this site** to restore redirects there.
