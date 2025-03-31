WRMCB=function(e){var c=console;if(c&&c.log&&c.error){c.log('Error running batched script.');c.error(e);}}
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:common', location = '/js/namespace.js' */
window.Confluence                              || (window.Confluence = {});
window.Confluence.UI                           || (window.Confluence.UI = {});
window.Confluence.UI.Components                || (window.Confluence.UI.Components = {});
window.Confluence.UI.Components.Pagination     || (window.Confluence.UI.Components.Pagination = {});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:common', location = '/js/internal/dark-features.js' */
/**
 * AMD shim of AJS.DarkFeatures so that other modules in this plugin can depend on it.
 *
 * This module should be removed when an official DarkFeatures module is defined in Confluence core.
 */
define('confluence-ui-components/dark-features',
[
    'ajs'
],
function(
    AJS
) {
    'use strict';

    return AJS.DarkFeatures;
});
}catch(e){WRMCB(e)};