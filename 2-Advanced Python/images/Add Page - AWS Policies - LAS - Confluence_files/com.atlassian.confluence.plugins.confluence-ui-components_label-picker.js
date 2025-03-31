WRMCB=function(e){var c=console;if(c&&c.log&&c.error){c.log('Error running batched script.');c.error(e);}}
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:label-picker', location = '/js/label-picker.js' */
define('confluence-ui-components/js/label-picker',
[
    'ajs',
    'confluence/legacy',
    'jquery',
    'underscore'
],
/**
 * A generic, reusable label picker component. The component itself is just select2 (http://ivaynberg.github.io/select2/)
 * with a custom placeholder/formatting/createSearchChoice properties. You can customize the component in the same way as you could
 * customize a standard select2.
 *
 * The default behaviour searches across all labels in the site. You can restrict it by passing in a data object to ajaxOpts.
 *
 * Usage:
 *
 * Minimum case: $("#label-search").auiSelect2(Confluence.UI.Components.LabelPicker.build());
 *
 * If you want to customize the behaviour of the picker or the underlying select2, pass in an opts object
 * that has the additional options for select2.
 *
 * $("#label-search").auiSelect2(Confluence.UI.Components.LabelPicker.build({
 *   placeholder: "my-placeholder"
 * }));
 *
 * If you want to pass extra options to the labels autocomplete endpoint query, use the queryOpts option
 *
 * $("#label-search").auiSelect2(Confluence.UI.Components.LabelPicker.build({
 *   queryOpts : {
 *     spaceKey : 'ABCD'
 *   }
 * }));
 *
 */
function (
    AJS,
    Confluence,
    $,
    _
) {
    'use strict';

    // Colon : is allowed
    var invalidCharactersRegex = /[;,\.\?&\[\(\)#\^\*@!<>\]]/g;

    function validateLabelName(labelName) {
        var uniqueInvalidCharacters = _.uniq(labelName.match(invalidCharactersRegex));
        return uniqueInvalidCharacters.join(' ');
    }

    function matchToLabel(contentNameMatch) {
        return {
            id : contentNameMatch.name,
            text : contentNameMatch.name
        };
    }

    // Sort selection order by label name
    function convertAndSortLabelMatches(matches) {
        if (!matches || !matches.length) {
            return null;
        }

        var labels = _.map(matches, matchToLabel);
        return _.sortBy(labels, function (label) {
            return label.text.toLowerCase();
        });
    }

    function processResponseData(data) {
        var matches = data.contentNameMatches;
        var suggestedLabels = convertAndSortLabelMatches(matches[0]);
        var otherLabels = convertAndSortLabelMatches(matches[1]);

        // NOTE: The autocompletelabel.action is currently only returning the "other" results array for performance
        // reasons, but when suggested labels are reinstated this component should support them.
        if (suggestedLabels && otherLabels) {
            return [
                {
                    text: "Suggested",
                    children: suggestedLabels
                },
                {
                    text: "Other",
                    children: otherLabels
                }
            ];
        }

        return suggestedLabels || otherLabels || [];
    }

    function buildAjaxDataFunction(ajaxQueryOpts) {
        return function(searchTerm) {
            return $.extend({
                query : searchTerm,
                // Don't search for suggested labels - causes performance issues.
                ignoreRelated: true,
                maxResults: 10
            }, ajaxQueryOpts);
        };
    }

    var select2Opts = {
        multiple : true,
        minimumInputLength : 1,
        maximumSelectionSize : 20,
        tokenSeparators: [' ', ','],
        formatInputTooShort : function(term, minLength) {
            return "Search and select by label name"
        },
        formatSelectionTooBig : function(maxSize) {
            return AJS.format("You can only input {0} labels", maxSize);
        },
        formatResult : function(result) {
            return Confluence.UI.Components.LabelPicker.templates.labelResult({
                label : {
                    labelName : result.text,
                    isNew : result.isNew
                }
            });
        },
        formatNoMatches : function(term) {
            var invalidCharacters = validateLabelName(term);
            if (invalidCharacters) {
                return Confluence.UI.Components.LabelPicker.templates.labelInvalid({
                    "inputValue" : term,
                    "invalidCharacters" : invalidCharacters
                });
            }

            return this.noMatches;
        },
        createSearchChoice : function(term) {
            if(!term) {
                return null;
            }

            // validate input value. If validated add into the select list
            var invalidCharacters = validateLabelName(term);
            if (invalidCharacters) {
                return null;
            }
            return {
                id : term,
                text : term,
                isNew : true
            };
        },
        ajax : {
            data : buildAjaxDataFunction(),
            dataType : "json",
            url : Confluence.getContextPath() + "/labels/autocompletelabel.action",
            results : function(data) {
                return {
                    results : processResponseData(data)
                };
            },
            quietMillis : 300
        },
        dropdownCssClass: 'labels-dropdown',
        containerCssClass: 'labels-autocomplete',

        // Required so that val() can be called on the select2 element. This simple implementation just uses the same
        // string for the id and text used for each value being set.
        initSelection: function (element, callback) {
            var labels = element.val().split(',');
            var data = _.map(labels, function (label) {
                return {id: label, text: label};
            });
            callback(data);
        }
    };

    /**
     * @param opts Options from the select2 API. They will override the defaults that are provided by the Label Picker. Include a queryOpts object to pass extra parameters to the ajax query.
     */
    function build(opts) {
        var extendedOpts = $.extend({}, select2Opts, opts);

        if (opts && opts.queryOpts) {
            extendedOpts.ajax.data = buildAjaxDataFunction(opts.queryOpts);
            delete extendedOpts.queryOpts;
        }

        if (!opts || !opts.noMatches) {
            /*
                 The text displayed when the search term is legit but no results are found.
                 We use a separate option to allow callers to override the displayed text, but the default is the
                 placeholder string.
             */
            extendedOpts.noMatches = extendedOpts.placeholder;
        }

        return extendedOpts;
    }

    return {
        build: build
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:label-picker', location = '/js/label-picker-legacy.js' */
/**
 * Shim to continue providing newly-AMD-fied label picker as a global var.
 */
window.Confluence.UI.Components.LabelPicker = require('confluence-ui-components/js/label-picker');

// Warn developers that still use the shim (build is the only method on it).
AJS.deprecate.prop(window.Confluence.UI.Components.LabelPicker, 'build', {
    sinceVersion: '1.4.18',
    extraInfo: "Use require('confluence-ui-components/js/label-picker')"
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:label-picker', location = '/soy/label-picker.soy' */
// This file was automatically generated from label-picker.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.UI.Components.LabelPicker.templates.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.UI == 'undefined') { Confluence.UI = {}; }
if (typeof Confluence.UI.Components == 'undefined') { Confluence.UI.Components = {}; }
if (typeof Confluence.UI.Components.LabelPicker == 'undefined') { Confluence.UI.Components.LabelPicker = {}; }
if (typeof Confluence.UI.Components.LabelPicker.templates == 'undefined') { Confluence.UI.Components.LabelPicker.templates = {}; }


Confluence.UI.Components.LabelPicker.templates.labelResult = function(opt_data, opt_ignored) {
  return '' + ((opt_data.label.isNew) ? soy.$$escapeHtml(AJS.format('\x22{0}\x22 - add a new label',opt_data.label.labelName)) : soy.$$escapeHtml(opt_data.label.labelName));
};
if (goog.DEBUG) {
  Confluence.UI.Components.LabelPicker.templates.labelResult.soyTemplateName = 'Confluence.UI.Components.LabelPicker.templates.labelResult';
}


Confluence.UI.Components.LabelPicker.templates.labelInvalid = function(opt_data, opt_ignored) {
  var output = '';
  var inputValueHtml__soy9 = '<b>' + soy.$$escapeHtml(opt_data.inputValue) + '</b>';
  var invalidCharactersHtml__soy13 = '<b>' + soy.$$escapeHtml(opt_data.invalidCharacters) + '</b>';
  output += soy.$$filterNoAutoescape(AJS.format('{0} contains invalid characters {1}',inputValueHtml__soy9,invalidCharactersHtml__soy13));
  return output;
};
if (goog.DEBUG) {
  Confluence.UI.Components.LabelPicker.templates.labelInvalid.soyTemplateName = 'Confluence.UI.Components.LabelPicker.templates.labelInvalid';
}

}catch(e){WRMCB(e)};