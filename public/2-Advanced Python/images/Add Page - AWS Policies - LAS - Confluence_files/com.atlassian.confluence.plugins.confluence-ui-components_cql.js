WRMCB=function(e){var c=console;if(c&&c.log&&c.error){c.log('Error running batched script.');c.error(e);}}
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'soy/cql/cql-component.soy' */
// This file was automatically generated from cql-component.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.UI.Components.CQL.Templates.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.UI == 'undefined') { Confluence.UI = {}; }
if (typeof Confluence.UI.Components == 'undefined') { Confluence.UI.Components = {}; }
if (typeof Confluence.UI.Components.CQL == 'undefined') { Confluence.UI.Components.CQL = {}; }
if (typeof Confluence.UI.Components.CQL.Templates == 'undefined') { Confluence.UI.Components.CQL.Templates = {}; }


Confluence.UI.Components.CQL.Templates.container = function(opt_data, opt_ignored) {
  return '<div class="cql-container"><div class="cql-error-container"></div><div class="cql-fields"></div></div>';
};
if (goog.DEBUG) {
  Confluence.UI.Components.CQL.Templates.container.soyTemplateName = 'Confluence.UI.Components.CQL.Templates.container';
}

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'soy/cql/cql-filter-field.soy' */
// This file was automatically generated from cql-filter-field.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.UI.Components.CQLFilters.Templates.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.UI == 'undefined') { Confluence.UI = {}; }
if (typeof Confluence.UI.Components == 'undefined') { Confluence.UI.Components = {}; }
if (typeof Confluence.UI.Components.CQLFilters == 'undefined') { Confluence.UI.Components.CQLFilters = {}; }
if (typeof Confluence.UI.Components.CQLFilters.Templates == 'undefined') { Confluence.UI.Components.CQLFilters.Templates = {}; }


Confluence.UI.Components.CQLFilters.Templates.baseFilterField = function(opt_data, opt_ignored) {
  var output = '<div class="cql-filter cql-field-' + soy.$$escapeHtml(opt_data.field.fieldName) + ' cql-type-' + soy.$$escapeHtml(opt_data.field.uiSupport.valueType) + '">';
  var id__soy8 = 'cql-field-' + soy.$$escapeHtml(opt_data.field.fieldName) + '-' + soy.$$escapeHtml(opt_data.counter);
  output += '<div class=\'cql-field-heading\'><label for="' + soy.$$escapeHtml(id__soy8) + '">' + soy.$$escapeHtml(opt_data.label) + ((! opt_data.field.fixed) ? '<span class="aui-icon aui-icon-small aui-iconfont-remove" title="' + soy.$$escapeHtml('Remove filter') + '"></span>' : '') + '</label></div><div class=\'cql-filter-field-input-container\'><input type="text" class="cql-field-input text" id="' + soy.$$escapeHtml(id__soy8) + '"></div></div>';
  return output;
};
if (goog.DEBUG) {
  Confluence.UI.Components.CQLFilters.Templates.baseFilterField.soyTemplateName = 'Confluence.UI.Components.CQLFilters.Templates.baseFilterField';
}

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'soy/cql/cql-filter-select.soy' */
// This file was automatically generated from cql-filter-select.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.UI.Components.CQL.FilterSelect.Templates.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.UI == 'undefined') { Confluence.UI = {}; }
if (typeof Confluence.UI.Components == 'undefined') { Confluence.UI.Components = {}; }
if (typeof Confluence.UI.Components.CQL == 'undefined') { Confluence.UI.Components.CQL = {}; }
if (typeof Confluence.UI.Components.CQL.FilterSelect == 'undefined') { Confluence.UI.Components.CQL.FilterSelect = {}; }
if (typeof Confluence.UI.Components.CQL.FilterSelect.Templates == 'undefined') { Confluence.UI.Components.CQL.FilterSelect.Templates = {}; }


Confluence.UI.Components.CQL.FilterSelect.Templates.container = function(opt_data, opt_ignored) {
  return '<div class="cql-add-filter-container"><button type="button" class="aui-button aui-button-link">' + soy.$$escapeHtml('Add filter(s)') + '</button><div class="input-wrapper hidden"><input class="select2-input" type="text" /></div></div>';
};
if (goog.DEBUG) {
  Confluence.UI.Components.CQL.FilterSelect.Templates.container.soyTemplateName = 'Confluence.UI.Components.CQL.FilterSelect.Templates.container';
}

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'soy/date-picker.soy' */
// This file was automatically generated from date-picker.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.UI.Components.DatePicker.templates.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.UI == 'undefined') { Confluence.UI = {}; }
if (typeof Confluence.UI.Components == 'undefined') { Confluence.UI.Components = {}; }
if (typeof Confluence.UI.Components.DatePicker == 'undefined') { Confluence.UI.Components.DatePicker = {}; }
if (typeof Confluence.UI.Components.DatePicker.templates == 'undefined') { Confluence.UI.Components.DatePicker.templates = {}; }


Confluence.UI.Components.DatePicker.templates.input = function(opt_data, opt_ignored) {
  return '<div class="aui-navgroup-vertical"><ul class="aui-nav"><li class="aui-nav-selected"><a data-value="">' + soy.$$escapeHtml('Any date') + '</a></li><li><a data-value="now(\'-1d\')">' + soy.$$escapeHtml('Last 24 hours') + '</a></li><li><a data-value="now(\'-1w\')">' + soy.$$escapeHtml('Last week') + '</a></li><li><a data-value="now(\'-1M\')">' + soy.$$escapeHtml('Last month') + '</a></li><li><a data-value="now(\'-1y\')">' + soy.$$escapeHtml('Last year') + '</a></li><li><a data-value="custom">' + soy.$$escapeHtml('Custom') + '</a><span class="absolute-date-pickers"><input class="from-date-picker text" type="date" /><span>&ndash;</span><input class="to-date-picker text" type="date" /></span></li></ul></div>';
};
if (goog.DEBUG) {
  Confluence.UI.Components.DatePicker.templates.input.soyTemplateName = 'Confluence.UI.Components.DatePicker.templates.input';
}

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'soy/cql/cql-type-picker.soy' */
// This file was automatically generated from cql-type-picker.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.UI.Components.CQL.TypePicker.templates.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.UI == 'undefined') { Confluence.UI = {}; }
if (typeof Confluence.UI.Components == 'undefined') { Confluence.UI.Components = {}; }
if (typeof Confluence.UI.Components.CQL == 'undefined') { Confluence.UI.Components.CQL = {}; }
if (typeof Confluence.UI.Components.CQL.TypePicker == 'undefined') { Confluence.UI.Components.CQL.TypePicker = {}; }
if (typeof Confluence.UI.Components.CQL.TypePicker.templates == 'undefined') { Confluence.UI.Components.CQL.TypePicker.templates = {}; }


Confluence.UI.Components.CQL.TypePicker.templates.suggestions = function(opt_data, opt_ignored) {
  var output = '<div class="aui-navgroup-vertical"><ul class="aui-nav">';
  var typeList4 = opt_data.types;
  var typeListLen4 = typeList4.length;
  for (var typeIndex4 = 0; typeIndex4 < typeListLen4; typeIndex4++) {
    var typeData4 = typeList4[typeIndex4];
    output += '<li ' + ((typeIndex4 == 0) ? ' class="aui-nav-selected"' : '') + '><a data-value="' + soy.$$escapeHtml(typeData4.type) + '">' + soy.$$escapeHtml(typeData4.label) + '</a></li>';
  }
  output += '<li><a data-value="custom">' + soy.$$escapeHtml('Custom') + '</a></li></ul></div>';
  return output;
};
if (goog.DEBUG) {
  Confluence.UI.Components.CQL.TypePicker.templates.suggestions.soyTemplateName = 'Confluence.UI.Components.CQL.TypePicker.templates.suggestions';
}

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'soy/cql/cql-space-field.soy' */
// This file was automatically generated from cql-space-field.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.UI.Components.CQL.SpaceField.templates.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.UI == 'undefined') { Confluence.UI = {}; }
if (typeof Confluence.UI.Components == 'undefined') { Confluence.UI.Components = {}; }
if (typeof Confluence.UI.Components.CQL == 'undefined') { Confluence.UI.Components.CQL = {}; }
if (typeof Confluence.UI.Components.CQL.SpaceField == 'undefined') { Confluence.UI.Components.CQL.SpaceField = {}; }
if (typeof Confluence.UI.Components.CQL.SpaceField.templates == 'undefined') { Confluence.UI.Components.CQL.SpaceField.templates = {}; }


Confluence.UI.Components.CQL.SpaceField.templates.archivedSpacesOption = function(opt_data, opt_ignored) {
  return '<span><input type="checkbox" value="true" id="search-filter-include-archived" name="includeArchivedSpaces"><label for="search-filter-include-archived">Search archived spaces</label></span>';
};
if (goog.DEBUG) {
  Confluence.UI.Components.CQL.SpaceField.templates.archivedSpacesOption.soyTemplateName = 'Confluence.UI.Components.CQL.SpaceField.templates.archivedSpacesOption';
}

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-special-spaces.js' */
define('confluence-ui-components/js/cql/internal/cql-special-spaces',
[
    'underscore'
],
/**
 * Helper method for handling special spaces (such as "Current Space" and "Favourite Spaces"), which takes into account
 * the current context. For example: "Current Space" is not applicable when on the search screen.
 * @module confluence-ui-components/js/cql/internal/cql-special-spaces
 */
function (
    _
) {

    'use strict';

    // This is a duplication of the key/values from BooleanQueryConverter.getSpaceType() in confluence-advanced-macros,
    // which should always stay in sync.
    var spaceIDToJSPropMapping = {
        //'conf_all',
        'conf_current' : 'currentSpace()',
        'conf_favorites' : 'favourite',
        'conf_global' : 'global',
        'conf_personal' : 'personal'
    };
    var JSPropToSpaceIDMapping = _.invert(spaceIDToJSPropMapping);

    function _getSpecialSpacesMapInContext(environment) {
        if (environment === 'search-screen') {
            return _.omit(spaceIDToJSPropMapping, 'conf_current');
        }
        return spaceIDToJSPropMapping;
    }

    function _getSpecialSpacesKeysInContext(environment) {
        return _.keys(_getSpecialSpacesMapInContext(environment));
    }

    function _getSpecialSpaceIDFromJSProp(property) {
        return JSPropToSpaceIDMapping[property];
    }

    return {
        getMap: _getSpecialSpacesMapInContext,
        getKeys: _getSpecialSpacesKeysInContext,
        getUIValue: _getSpecialSpaceIDFromJSProp
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-ajax.js' */
define('confluence-ui-components/js/cql/internal/cql-ajax',
[
    'jquery',
    'underscore',
    'ajs'
],
/**
 * Handles server requests for CQL UI operations.
 */
function (
    $,
    _,
    AJS
) {

    'use strict';

    // CQL field definitions Deferred object. Cached to avoid unnecessary lookups, as it shouldn't change during a single
    // page view.
    var fieldsDeferred;

    /**
     * Retrieves CQL field definitions, made available via a jQuery Deferred that is resolved when the definitions are
     * available.
     */
    function getFields() {
        if (!fieldsDeferred) {
            // We wrap the AJAX call for the fields in a custom Deferred that lets us filter the results that are
            // passed to the listening code.
            fieldsDeferred = $.Deferred();

            var resolveFields = function(fieldMap) {
                var fieldArrays = _.values(fieldMap);
                if (!fieldArrays.length) {
                    // TODO - CRA-439 AJAX errors need love too.
                    throw Error("Unknown CQL field data returned from server - cannot initialise CQL fields.");
                }

                var fields = _.union.apply(_, fieldArrays);
                fields = _.sortBy(fields, 'fieldName');

                fieldsDeferred.resolve(fields);
            };
            var rejectFields = function() {
                fieldsDeferred.reject();
            };

            $.getJSON(AJS.contextPath() + "/rest/cql/fields?filter=withUiSupport")
                .done(resolveFields)
                .fail(rejectFields);
        }
        return fieldsDeferred.promise();
    }

    /**
     * Parses expressions out of CQL, returning a list of fields and values.
     */
    function parseClauses(cql) {
        return $.getJSON(AJS.contextPath() + "/rest/cql/expressions?cql=" + encodeURIComponent(cql));
    }

    /**
     * Returns a list of content types available for CQL searches.
     */
    function getContentTypes() {
        return $.getJSON(AJS.contextPath() + "/rest/cql/contenttypes?category=content");
    }

    /**
     * Returns a list of all types available for CQL searches, including non-content types such as Spaces and Users.
     */
    function getTypes() {
        return $.getJSON(AJS.contextPath() + "/rest/cql/contenttypes?category=all");
    }

    return {
        getFields: getFields,
        parseClauses: parseClauses,
        getTypes: getTypes,
        getContentTypes: getContentTypes
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-date-picker.js' */
define('confluence-ui-components/js/cql/internal/cql-date-picker',
[
    'ajs',
    'jquery'
],
/**
 * A picker for dates that supports picking from a set list of ranges or entering one manually.
 *
 * Manually-entered date ranges can be open at either end.
 */
function (
    AJS,
    $
) {
    'use strict';

    function build($input) {

        var $picker = $(Confluence.UI.Components.DatePicker.templates.input());
        var $options = $picker.find('.aui-nav li');
        var $absolutePickerWrapper = $picker.find('.absolute-date-pickers').hide(); // start hidden
        var $fromPickerInput = $picker.find('.from-date-picker');
        var $toPickerInput = $picker.find('.to-date-picker');
        var triggerDateChanged = function() {};
        this.onChange = function(callback) {
            triggerDateChanged = callback;
            $fromPickerInput.change(callback);
            $toPickerInput.change(callback);
        };

        $picker.on('click', '.aui-nav a', function () {
            var currentlySelectedLi = $options.filter('li.aui-nav-selected');
            var newLi = $(this).closest('li');
            if (currentlySelectedLi[0] != newLi[0]) {
                $options.not(newLi).removeClass('aui-nav-selected');
                newLi.addClass('aui-nav-selected');
                triggerDateChanged();
            }

            if ($(this).data('value') === 'custom') {
                $absolutePickerWrapper.slideDown('fast');
            } else {
                $absolutePickerWrapper.slideUp('fast');
            }
        });

        var auiDatePickerOptions = {
            overrideBrowserDefault: true
        };
        AJS.DatePicker($fromPickerInput, auiDatePickerOptions);
        AJS.DatePicker($toPickerInput, auiDatePickerOptions);

        // Need to override the defaults set by AUI.
        $fromPickerInput.attr('placeholder', "From");
        $toPickerInput.attr('placeholder', "To");

        $input.replaceWith($picker);

        return  {
            getSelectedOption: function () {
                var $selected = $options.filter('.aui-nav-selected').find('a');
                return $selected.data('value');
            },

            selectOption: function (value) {
                var $selectedRelative = $options.find('a[data-value="' + value + '"]');
                $selectedRelative.click();
            },

            getFromDate: function () {
                return $fromPickerInput.val();
            },

            getToDate: function () {
                return $toPickerInput.val();
            },

            setFromDate: function (dateStr) {
                $fromPickerInput.val(dateStr);
                $options.find("a[data-value='custom']").click();
            },

            setToDate: function (dateStr) {
                $toPickerInput.val(dateStr);
                $options.find("a[data-value='custom']").click();
            }
        };
    }

    return {
        build: build
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-type-picker.js' */
define('confluence-ui-components/js/cql/internal/cql-type-picker',
[
    'jquery',
    'underscore',
    'ajs',
    'confluence-ui-components/js/cql/internal/cql-ajax',
    'confluence-ui-components/js/include-exclude-picker',
    'confluence/legacy',
    'confluence-ui-components/js/cql/internal/cql-set-value-helper'
],
/**
 * A picker for extensible content types, e.g. page, blogpost, comment, attachment, question, file...
 */
function (
    $,
    _,
    AJS,
    cqlAjax,
    includeExcludePicker,
    Confluence,
    setValueHelper
) {
    'use strict';

    // CQL content types Deferred object. Cached to avoid unnecessary lookups, as it shouldn't change during a single
    // page view.
    var typesDeferred;

    // Stores the transformed result from the typesDeferred. Empty until the deferred returns.
    var data = [];

    function cacheData(results) {
        data = _.map(results, function(result) {
            return {
                id: result.type,
                text: result.label
            };
        });
    }

    // Private method used in testing, resets 'static' state.
    function _clearCache() {
        typesDeferred = null;
        data = [];
    }

    function _getPicklistKey(values, suggestions) {
        if (values.length === 0) {
            return '';
        }

        if (values.length == 1 && _.contains(_.pluck(suggestions, 'type'), values[0])) {
            return values[0];
        }
        return 'custom';
    }

    function build(suggestions, contentTypesOnly) {

        var $input, $options, $customTypesContainer, allOptions = [];

        if (!typesDeferred) {
            // Lazy-load and cache the types from the server.
            typesDeferred = contentTypesOnly ? cqlAjax.getContentTypes() : cqlAjax.getTypes();
            typesDeferred.done(cacheData);
        }

        typesDeferred.done(function () {
            if (suggestions.length) {
                // Add any suggestions not already in the option list.
                var allDataIds = _.pluck(data, 'id');
                allOptions = [].concat(data);
                suggestions.forEach(function(suggestion) {
                    // Any 'new' types such as Spaces and Users need adding to the dropdown.
                    if (suggestion.type !== '' && !_.contains(allDataIds, suggestion.type)) {
                        allOptions.push({
                            id: suggestion.type,
                            text: suggestion.label
                        });
                    }
                });
            }
            else {
                allOptions = data;
            }
        });

        var select2Options = {
            query: function(query, stripPrefix, formatResult) {
                // Defer query execution until types from server are returned. If we don't do this, when a newly-created
                // type field is triggered it will show "No results" instead of the expected Type suggestions.
                typesDeferred.done(function () {
                    // Need to use the strip function to get
                    // the search term prefix which will be applied
                    // to all search results with the formatResult
                    stripPrefix(query.term);
                    // The 'local' function is what is responsible for
                    // the standard filtering behaviour when using the 'data' options of Select2
                    var filterFn = window.Select2.query.local({
                        results: _.map(allOptions, formatResult)
                    });
                    filterFn(query);
                });
            },
            initSelection: function (element, callback) {
                var initValues = element.val().split(',');
                var prefix = '';
                // We need to check if the result has a prefix and strip it out
                // This is ugly but it's the only solution for now for some reason, sez CI.
                var initValuesWithoutPrefix = _.map(initValues, function(type) {
                    var firstChar = type.charAt(0);
                    if (firstChar === '-') {
                        prefix = '-';
                        return type.substring(1);
                    }
                    return type;
                });
                typesDeferred.done(function() {
                    var initData = _.filter(allOptions, function(result) {
                        return _.contains(initValuesWithoutPrefix, result.id);
                    });
                    // Add prefix back
                    callback(_.map(initData, function(result) {
                        return {
                            id: prefix + result.id,
                            text: prefix + result.text
                        };
                    }));
                });
            },
            multiple: true,
            placeholder: "All content types"
        };

        function setupInput(input) {
            $input = input;

            // Trace when field changes to assist webdriver tests
            if (AJS.trace) {
                $input.on('change', function() {
                     AJS.trace("type.field.changed");
                });
            }

            // If pick list suggestions have been provided. Render them before the input field
            if (suggestions.length) {
                var $suggestions = $(Confluence.UI.Components.CQL.TypePicker.templates.suggestions({
                    types: suggestions
                }));
                $options = $suggestions.find('.aui-nav li');
                $input.before($suggestions);

                $suggestions.on('click', '.aui-nav a', function () {
                    // Set styling for selected pick list item
                    var myLi = $(this).closest('li');
                    var $previousOption = $options.filter('.aui-nav-selected');
                    // We have selected the same pick list option, do nothing
                    if (myLi[0] === $previousOption[0]) {
                        return;
                    }
                    $previousOption.removeClass('aui-nav-selected');
                    //$options.not(myLi).removeClass('aui-nav-selected');
                    myLi.addClass('aui-nav-selected');

                    // Show input field if 'custom' pick list item selected
                    // Otherwise hide it
                    var selection = $(this).attr('data-value');
                    if (selection == 'custom') {
                        $customTypesContainer.slideDown('fast');
                    } else {
                        $customTypesContainer.hide();
                    }

                    var triggerChangeEvent = true;
                    $input.select2("val", [selection], triggerChangeEvent);
                });
            }

            $input.auiSelect2(includeExcludePicker.build(select2Options));

            if (suggestions.length) {
                $customTypesContainer = $input.closest('.cql-filter').find('.select2-container');
                $customTypesContainer.hide();
            }
        }

        return {
            setupInput: setupInput,

            // Allows callers to define their own code for setting values; it will only run after typesDeferred
            // has been resolved and we have a list of types.
            //
            // It returns another deferred which is resolved when new values have been set to the input field
            // and a change event has been fired
            setValues: function (values) {
                if ($options) {
                    // Show selected value in picklist
                    var pickerKey = _getPicklistKey(values, suggestions);
                    var $option = $options.find('[data-value="' + pickerKey + '"]').parent();
                    $options.not($option).removeClass('aui-nav-selected');
                    $option.addClass('aui-nav-selected');
                    if (pickerKey === 'custom') {
                        $customTypesContainer.show();
                    }
                }
                var setValuesDeferred = $.Deferred();
                typesDeferred.done(function() {
                    setValueHelper.setValues($input, values).done(function () {
                        setValuesDeferred.resolve();
                    });
                });
                return setValuesDeferred;
            }
        };
    }

    return {
        build: build,
        _clearCache: _clearCache,
        _getPicklistKey: _getPicklistKey
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-field-model.js' */
define('confluence-ui-components/js/cql/internal/cql-field-model', [],
/**
 * Works with back-end QueryField objects.
 */
function () {

    'use strict';
    
    function getLabel(field) {
        return field.uiSupport.label.translation;
    }

    function setLabel(field, label) {
        field.uiSupport.label.translation = label;
    }

    return {
        getLabel: getLabel,
        setLabel: setLabel
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-space-expression-adjuster.js' */
define('confluence-ui-components/js/cql/internal/cql-space-expression-adjuster',
[
    'underscore',
    'confluence-ui-components/js/cql/internal/cql-special-spaces'
],
/**
 * Adjusts values in space CQL expressions for use in a CQL.FilterField.
 */
function (
    _,
    specialSpaces
) {
    'use strict';

    /**
     * Combines functionValues with values in a space expression.
     *
     * @param spaceExpression CQL QueryExpression to adjust
     * @returns object the updated QueryExpression
     */
    function convertFunctionValues(spaceExpression) {
        var functionValues = spaceExpression.functionValues;
        if (!functionValues || !functionValues.length) {
            return spaceExpression;  // nothing to do.
        }

        var convertedValues = [];
        _.each(functionValues, function (functionValue) {
            if (functionValue.functionName === 'currentSpace') {
                convertedValues.push(specialSpaces.getUIValue('currentSpace()'));
            }
            else {
                throw new Error(functionValue.functionName + ' is not a known function');
            }
        });

        // Put function values before normal ones in the UI.
        spaceExpression.values = convertedValues.concat(spaceExpression.values);
        return spaceExpression;
    }

    return {
        convertFunctionValues: convertFunctionValues
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-autocomplete-filter-field.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-autocomplete-filter-field',
[
    'jquery',
    'ajs',
    'confluence/legacy',
    'confluence-ui-components/js/cql/internal/cql-expression-builder',
    'confluence-ui-components/js/cql/internal/cql-set-value-helper'
],
/**
 * Provides setup and behaviour for Autocomplete CQL filter fields that specify a data-uri.
 */
function (
    $,
    AJS,
    Confluence,
    expressionBuilder,
    setValueHelper
) {
    'use strict';

    function processResponseData(data) {

        var suggested = data.suggestedResults;
        var found = data.searchResults;

        if (!suggested.length) {
            return found;  // if found is empty too, so be it.
        }
        if (!found.length) {
            return suggested;
        }

        return [{
            text: "Suggestions",
            children: suggested
        }, {
            text: "Search results",
            children: found
        }];
    }

    function ajaxData(query) {
        return {
            query: query,
            searchContext: JSON.stringify({
                spaceKey: AJS.Meta.get('space-key'),
                contentId: AJS.Meta.get('content-id')
            })
        };
    }

    var select2Opts = {
        placeholder: "Start typing to search",

        multiple : true,
        tokenSeparators: [' ', ','],

        // Always allow the option of adding a new choice.
        createSearchChoice : function(term) {
            if (!term) {
                return null;
            }

            return {
                id : term,
                text : "New result: " + term,
                isNew : true
            };
        },
        // TODO CRA-641 : this setting will only work when the AUI upgrade is complete. dT
        createSearchChoicePosition: 'bottom',

        ajax : {
            data: ajaxData,
            results : function(data) {
                return {
                    results : processResponseData(data)
                };
            },
            quietMillis : 300
        },

        // Required so that val() can be called on the select2 element. This simple implementation just uses the same
        // string for the id and text used for each value being set.
        initSelection: function (element, callback) {
            var labels = element.val().split(',');
            var data = labels.map(function (label) {
                return {id: label, text: label};
            });
            callback(data);
        }
    };

    function isAbsoluteUri(uri) {
        return uri.indexOf('http://') === 0 ||
               uri.indexOf('https://') === 0;
    }

    function getUrl(dataUri) {
        if (isAbsoluteUri(dataUri)) {
            return dataUri;
        } else {
            return Confluence.getContextPath() + dataUri;
        }
    }

    function build(field) {

        var $input;

        return {

            setupInput: function (input) {
                $input = input;

                var ajax = $.extend({}, select2Opts.ajax, {
                    url: getUrl(field.uiSupport.dataUri)
                });
                var opts = $.extend({}, select2Opts, {
                    ajax: ajax
                });  // TODO - any neater ways of doing this "deep" override? dT

                input.auiSelect2(opts);
            },

            asCqlFunc: function() {
                var val = this.input.val().trim();
                if (!val) {
                    return undefined;
                }
                return expressionBuilder.buildEqualityExpressionFromValuesString(this.fieldName, val);
            },

            setValues: function(expression) {
                return setValueHelper.setValues($input, expression.values);
            }
        };
    }

    return {
        build: build,

        // Exposed for unit-testing
        _getUrl: getUrl,
        _ajaxData: ajaxData
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-content-filter-field.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-content-filter-field',
[
    'jquery',
    'confluence-ui-components/js/page-picker',
    'confluence-ui-components/js/cql/internal/cql-expression-builder',
    'confluence-ui-components/js/cql/internal/cql-set-value-helper'
],
/**
 * Provides setup and behaviour for Label CQL filter fields
 */
function (
    $,
    pagePicker,
    expressionBuilder,
    setValueHelper
) {
    'use strict';

    // Need to add "page:1234567" format again...
    // TODO CRA-442 - /cql/fields REST resource needs to provide entity-type, so that the UI here knows
    // whether to display a page/blog/content picker.
    function addType(id) {
        return 'page:' + id;  // TODO CRA-418 allow type information in id
    }

    function addFunctionValue(functionValue) {
        return 'content-function:' + functionValue.functionName + '()'; // NO PARAMS FOR YOU.
    }

    function addValuePrefixes(expression) {
        return expression.values.map(addType).concat(expression.functionValues.map(addFunctionValue));
    }

    function build() {

        var $input;

        return {
            setupInput: function (input) {
                $input = input;

                var options = {
                    // TODO - CRA-530 '=' vs 'in' ops should come from the field's "supportedOps" property.
                    multiple: this.fieldName !== 'parent',
                    suggestedContentFunctions: ['currentContent()']
                };
                input.auiSelect2(pagePicker.build(options));
            },

            asCqlFunc: function() {
                var val = this.input.val().trim();
                if (!val) {
                    return undefined;
                }
                // PagePicker returns values like "page:1234567,blogpost:9876543,content-function:currentContent()" so
                // extract the ids.
                var ids = val.replace(/[a-z\-]+:/g, '');
                return expressionBuilder.buildEqualityExpressionFromValuesString(this.fieldName, ids);
            },

            // Visible for unit testing
            _addValuePrefixes: addValuePrefixes,

            setValues: function(expression) {
                var withTypes = addValuePrefixes(expression);

                return setValueHelper.setValues($input, withTypes);
            }
        };
    }

    return {
        build: build
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-type-suggestions.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-type-suggestions',
[
    'ajs'
],
/**
 * Provides suggested options for CQL 'Type' filter fields.
 */
function (
    AJS
) {
    'use strict';

    /**
     * Returns a list of hard-coded Type suggestions for the Search screen CQL component.
     *
     * This method should in future be able to load suggestions from some data in the DOM, such as via AJS.Data.
     * Reasoning for not using AJAX for this list is that the Search page needs to be able to display the suggestion
     * list as the page renders, not later.
     */

    var hardcodedList = [
        {
            type: '',
            label: "All content"
        },
        {
            type: 'page',
            label: "Pages"
        },
        {
            type: 'blogpost',
            label: "Blog Posts"
        },
        {
            type: 'attachment',
            label: "Attachments"
        },
        {
            type: 'space',
            label: "Spaces"
        }
    ];

    function getList() {
        return hardcodedList;
    }

    return {
        getList: getList
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-type-filter-field.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-type-filter-field',
[
    'confluence-ui-components/js/cql/internal/cql-type-picker',
    'confluence-ui-components/dark-features',
    'confluence-ui-components/js/cql/internal/filterfields/cql-type-suggestions'
],
/**
 * Provides setup and behaviour for CQL 'Type' filter fields.
 *
 * When presented in different contexts (e.g. in Search screen vs in Macro Browser form for 'Content by Label' macro)
 * this filter may provide suggestions and have limited types available.
 */
function (
    TypePicker,
    DarkFeatures,
    Suggestions
) {
    'use strict';

    function build(field) {

        var picker;

        return {
            setupInput: function (input, context) {

                var suggestedTypes = [];
                var contentTypesOnly = true;

                if ((context.environment === 'search-screen' && context.searchType == 'all')
                        || DarkFeatures.isEnabled('cql.force.full.search.mode')) {
                    // These suggested types will be displayed as the Search screen is rendered, so they need to NOT
                    // come from an AJAX call. Also, the current contenttypes REST call needs to have its results filtered
                    // to include the values from the picklist (i.e. when typing 'Peo' in the search screen picker, the
                    // 'People' option should appear.
                    suggestedTypes = Suggestions.getList();
                    contentTypesOnly = false;
                }

                picker = TypePicker.build(suggestedTypes, contentTypesOnly);
                picker.setupInput(input);
            },

            setValues: function(expression) {
                return picker.setValues(expression.values);
            }
        };
    }

    return {
        build: build
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-date-filter-field.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-date-filter-field',
[
    'ajs',
    'underscore',
    'confluence-ui-components/js/cql/internal/cql-date-picker'
],
/**
 * A picker for CQL date valueTypes that supports picking from a set list of ranges or entering one manually.
 *
 * Manually-entered date ranges can be open at either end.
 */
function (
    AJS,
    _,
    DatePicker
) {
    'use strict';

    function build(field) {

        var fieldName = field.fieldName;
        var datePicker;

        function getCustomExpression() {
            var fromDate = datePicker.getFromDate();
            var toDate = datePicker.getToDate();

            var fromExpr, toExpr;
            if (fromDate) {
                fromExpr = fieldName + ' >= "' + fromDate + '"';
            }
            if (toDate) {
                toExpr = fieldName + ' <= "' + toDate + '"';
            }

            if (fromExpr && toExpr) {
                return fromExpr + ' and ' + toExpr;
            }
            return fromExpr || toExpr || '';
        }

        return {
            /**
             * The incoming input is just used as an anchor for adding the Soy render and then deleted.
             */
            setupInput: function (input) {
                // Build this picker in the context of this filter field so we can add our own onChange method
                datePicker = DatePicker.build.call(this, input);
            },

            /**
             * There are four supported cases, like:
             *
             * 1. created >= now('-1w')
             * 2. created >= 2015-05-10
             * 3. created <= 2015-06-10
             * 4. created >= 2015-05-10 and created <= 2015-06-10
             *
             * The first is represented by a single nested expression with a 'now' functionValue, which is
             * populated into one of the hard-coded "relative" options such as "Last week" or "Last month".
             *
             * The second and third are also represented by single nested expressions, but with absolute
             * date values, and are loaded into the absolute date picker component at either end.
             *
             * The fourth case is represented by two nested expressions and loaded into the absolute date
             * picker in a similar way to the second and third cases.
             */
            setValues: function(expression) {
                if (!datePicker) {
                    AJS.warn("DatePicker not set yet, can't set values");
                    return;
                }

                // Date fields get wrapped expressions to support phrases like
                // created >= 2014-06-09 and created <= 2014-06-10
                var expressions = expression.expressions;
                if (expressions.length < 1 || expressions.length > 2) {
                    // This is unlikely to ever, ever happen.
                    AJS.warn("Can't set date value with expressions.length: " + expressions.length);
                    return;
                }
                if (expressions.length === 1 && expressions[0].functionValues.length === 1 &&
                        expressions[0].functionValues[0].functionName === 'now') {
                    // A relative date.
                    if (expressions[0].operator !== '>=') {
                        AJS.warn("Unsupported date picker relative date operator: " + expressions[0].operator);
                        return;
                    }
                    var relDate = expressions[0].functionValues[0].parameters[0];
                    datePicker.selectOption("now('" + relDate + "')");

                }
                else {
                     // Load the absolute date pickers.
                    _.each(expressions, function (expression) {
                        if (expression.values.length === 1) { // i.e. an absolute date
                            var dateStr = expression.values[0];
                            if (expression.operator === '>=') {
                                datePicker.setFromDate(dateStr);
                            }
                            else if (expression.operator === '<=') {
                                datePicker.setToDate(dateStr);
                            }
                        }
                    });
                }
            },

            /**
             * Similar to setValues, in the opposite direction - values in the relative options turn into
             * a 'now' function invocation, while absolute date picker values are inserted into the
             * expression RHS 'as-is'.
             */
            asCqlFunc: function() {
                if (!datePicker) {
                    AJS.warn("DatePicker not set yet, can't get CQL");
                    return;
                }

                var value = datePicker.getSelectedOption();
                if (!value) {
                    // "Any date" option selected
                    return '';
                }
                if (value === 'custom') {
                    return getCustomExpression();
                }
                return fieldName + ' >= ' + value;
            }
        };
    }

    return {
        build: build
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-label-filter-field.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-label-filter-field',
[
    'jquery',
    'ajs',
    'confluence-ui-components/js/label-picker',
    'confluence-ui-components/js/include-exclude-picker',
    'confluence-ui-components/js/cql/internal/cql-set-value-helper'
],
/**
 * Provides setup and behaviour for Label CQL filter fields
 */
function (
    $,
    AJS,
    labelPicker,
    includeExcludePicker,
    setValueHelper
) {

    'use strict';

    function build() {

        var $input;

        return {
            setupInput: function (input) {
                $input = input;

                input.auiSelect2(includeExcludePicker.build(labelPicker.build({
                    noMatches: "No matching labels found"
                })));
            },

            setValues: function (clause) {
                return setValueHelper.setValues($input, clause.values);
            }
        };
    }

    return {
        build: build
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-space-filter-field.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-space-filter-field',
[
    'jquery',
    'confluence-ui-components/js/space-picker',
    'confluence-ui-components/js/include-exclude-picker',
    'confluence-ui-components/js/cql/internal/cql-special-spaces',
    'confluence-ui-components/js/cql/internal/cql-space-expression-adjuster',
    'confluence-ui-components/js/cql/internal/cql-space-expression-builder',
    'confluence-ui-components/js/cql/internal/cql-set-value-helper',
    'confluence/legacy'
],
/**
 * Provides setup and behaviour for Space CQL filter fields
 */
function (
    $,
    spacePicker,
    includeExcludePicker,
    specialSpaces,
    spaceExpressionAdjuster,
    spaceExpressionBuilder,
    setValueHelper,
    Confluence
) {
    'use strict';

    function build() {

        var $input;

        return {
            setupInput: function (input, context) {
                $input = input;

                input.auiSelect2(includeExcludePicker.build(spacePicker.build({
                    multiple: true,
                    suggestCategories: specialSpaces.getKeys(context.environment),

                    // CRA-547 Stops space.type and space values from being mixed.
                    disableMixedSpaceTypes: true
                })));

                if (context.environment === 'search-screen') {
                    var $archivedSpacesOption = $(Confluence.UI.Components.CQL.SpaceField.templates.archivedSpacesOption());
                    $input.after($archivedSpacesOption);
                    this.onChange = function(callback) {
                        var $archivedSpacesOptionInput = $archivedSpacesOption.find('#search-filter-include-archived');
                        $archivedSpacesOptionInput.change(callback);
                        $input.change(callback);
                    };
                }
            },

            asCqlFunc: function() {
                // The Space picker might return "conf_X" category values - these need converting to the correct
                // CQL expression
                return spaceExpressionBuilder.buildExpressionFromValuesString(this.input.val());
            },

            setValues: function(expression) {
                // Convert functionValues (e.g. currentSpace()) into UI-friendly values
                spaceExpressionAdjuster.convertFunctionValues(expression);

                return setValueHelper.setValues($input, expression.values);
            }
        };
    }

    return {
        build: build
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-user-filter-field.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-user-filter-field',
[
    'underscore',
    'jquery',
    'ajs',
    'confluence/api/constants',
    'confluence-ui-components/js/user-group-select2'
],
/**
 * Provides setup and behaviour for User CQL filter fields
 */
function (
    _,
    $,
    AJS,
    CONSTANTS,
    autocompleteMultiUser
) {

    'use strict';

    function build() {

        var $input;

        return {
            setupInput: function (input) {
                $input = input;

                input.addClass('select2-input autocomplete-multiusergroup');

                autocompleteMultiUser.bind(input.parent());
            },

            /**
             Setting user values is a little bit interesting. The values stored in CQL are only usernames and don't
             include things required for rendering, i.e. Full Name and Avatar.

             This filter field delegates to the autocompleteMultiUser component. The component uses our legacy
             prototype REST API user search for its User data, so we call the API manually here to retrieve the
             User render data.

             The legacy API only allows searching on one string at a time (natch), so we must make a separate AJAX
             request for each user to display. Crappy, right? Bring on RA's common Atlassian User REST API, right?

             @param expression CQL query expression
             */
            setValues: function(expression) {
                var values = expression.values;
                if (!values || !values[0]) {
                    return;
                }
                function generateFormerUser(username) {
                    return {
                        id: username, // Didn't find a user with this username.
                        text: "Former user",
                        imgSrc: CONSTANTS.CONTEXT_PATH + "/images/icons/profilepics/default.png"
                    };
                }
                var requests = [];
                var users = [];
                var defaultProfilePic = CONSTANTS.CONTEXT_PATH + "/images/icons/profilepics/default.png";
                for (var i = 0; i < values.length; i++) {
                    var request = function(username) {
                        return $.getJSON(CONSTANTS.CONTEXT_PATH + "/rest/api/user?username=" + username)
                            .done(function(user) {
                                if (user && user.accountId) {
                                    users.push({
                                        id: user.username,
                                        text: user.displayName,
                                        imgSrc: user.profilePicture.path || defaultProfilePic
                                    });
                                } else {
                                    users.push(generateFormerUser(username));
                                }
                            }).fail(function() {
                                users.push(generateFormerUser(username));
                            });
                    };
                    requests.push(request(values[i]));
                }

                // wait for all requests to finish, whether they passed/failed and then populate the field value
                return $.when.apply($, _.map(requests, function (aRequest) {
                    var monitor = $.Deferred();
                    aRequest.always(function () {
                        monitor.resolve();
                    });
                    return monitor.promise();
                })).done(function () {
                    if (users.length) {
                        $input.auiSelect2("data", users);
                    }
                });
            }
        };
    }

    return {
        build: build
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-account-id-filter-field.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-account-id-filter-field',
[
    'underscore',
    'jquery',
    'ajs',
    'confluence/api/constants',
    'confluence-ui-components/js/user-select2'
],
/**
 * Provides setup and behaviour for user's accountId valueType CQL filter fields
 */
function (
    _,
    $,
    AJS,
    CONSTANTS,
    autocompleteMultiUser
) {

    'use strict';

    function build() {

        var $input;

        return {
            setupInput: function (input) {
                $input = input;

                input.addClass('select2-input autocomplete-multiuser');

                autocompleteMultiUser.bind(input.parent());
            },

            /**
             Setting user values is a little bit interesting. The values stored in CQL are only accountIds and don't
             include things required for rendering, i.e. Full Name and Avatar.

             This filter field delegates to the autocompleteMultiUser component. The component uses our legacy
             prototype REST API user search for its User data, so we call the API manually here to retrieve the
             User render data.

             The legacy API only allows searching on one string at a time (natch), so we must make a separate AJAX
             request for each user to display. Crappy, right? Bring on RA's common Atlassian User REST API, right?

             @param expression CQL query expression
             */
            setValues: function(expression) {
                var values = expression.values;
                if (!values || !values[0]) {
                    return;
                }
                var defaultProfilePic = CONSTANTS.CONTEXT_PATH + "/images/icons/profilepics/default.png";
                function generateFormerUser(accountId) {
                    return {
                        id: accountId, // Didn't find a user with this accountId.
                        text: "Former user",  // Will be substitute with nick name, once backend fully support nickname from PRS
                        imgSrc: defaultProfilePic
                    };
                }
                var requests = [];
                var users = [];

                for (var i = 0; i < values.length; i++) {
                    var request = function(accountId) {
                        return $.getJSON(CONSTANTS.CONTEXT_PATH + "/rest/api/user?accountId=" + accountId)
                            .done(function(user) {
                                if (user && user.accountId) {
                                    users.push({
                                        id: user.accountId,
                                        text: user.displayName,
                                        imgSrc: user.profilePicture.path || defaultProfilePic
                                    });
                                } else {
                                    users.push(generateFormerUser(accountId));
                                }
                            }).fail(function() {
                                users.push(generateFormerUser(accountId));
                            });
                    };

                    requests.push(request(values[i]));
                }

                // wait for all requests to finish, whether they passed/failed and then populate the field value
                return $.when.apply($, _.map(requests, function (aRequest) {
                    var monitor = $.Deferred();
                    aRequest.always(function () {
                        monitor.resolve();
                    });
                    return monitor.promise();
                })).done(function () {
                    if (users.length) {
                        $input.auiSelect2("data", users);
                    }
                });
            }
        };
    }

    return {
        build: build
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/filterfields/cql-filter-field-configs.js' */
define('confluence-ui-components/js/cql/internal/filterfields/cql-filter-field-configs',
[
    'confluence-ui-components/js/cql/internal/filterfields/cql-autocomplete-filter-field',
    'confluence-ui-components/js/cql/internal/filterfields/cql-content-filter-field',
    'confluence-ui-components/js/cql/internal/filterfields/cql-type-filter-field',
    'confluence-ui-components/js/cql/internal/filterfields/cql-date-filter-field',
    'confluence-ui-components/js/cql/internal/filterfields/cql-label-filter-field',
    'confluence-ui-components/js/cql/internal/filterfields/cql-space-filter-field',
    'confluence-ui-components/js/cql/internal/filterfields/cql-user-filter-field',
    'confluence-ui-components/js/cql/internal/filterfields/cql-account-id-filter-field'
],
/**
 * Manages configurations used in CQL Filter fields.
 */
function (
    autocompleteFilterFieldConfig,
    contentFilterFieldConfig,
    contentTypeFilterFieldConfig,
    dateFilterFieldConfig,
    labelFilterFieldConfig,
    spaceFilterFieldConfig,
    userFilterFieldConfig,
    accountIdFilterFieldConfig
) {
    'use strict';

    var configsByValueType = {
        contentId: contentFilterFieldConfig,
        contentType: contentTypeFilterFieldConfig,
        date: dateFilterFieldConfig,
        label: labelFilterFieldConfig,
        space: spaceFilterFieldConfig,
        user: userFilterFieldConfig,
        accountId: accountIdFilterFieldConfig
    };

    return {
        getConfig: function (field) {
            var uiSupport = field.uiSupport;

            if (uiSupport.dataUri) {
                return autocompleteFilterFieldConfig.build(field);
            }

            if (configsByValueType[uiSupport.valueType]) {
                return configsByValueType[uiSupport.valueType].build(field);
            }

            return {};
        }
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-filter-format.js' */
define('confluence-ui-components/js/cql/internal/cql-filter-format',
    [
        'jquery',
        'underscore',
        'ajs',
        'confluence-ui-components/dark-features',
        'confluence-ui-components/js/cql/internal/cql-field-model'
    ],
    /**
     * Formats CQL filter fields UI into organized groups for macro modernization.
     */
    function (
        $,
        _,
        AJS,
        DarkFeatures,
        fieldModel
    ) {
        'use strict';

        /**
         * Defines the UI grouping and order of CQL filter fields.
         * Array of groups in the format: {
         *     "label": <string> Group label to appear in input dropdown
         *     "children": <Array[string]> list of filter fields id that belong in the group
         * }
         */
        var fieldFormat = [
            {
                label: "Content",
                children: ["label", "title", "type", "text"]
            },
            {
                label: "Time",
                children: ["created", "lastmodified"]
            },
            {
                label: "User",
                children: ["creator", "creator.accountid", "owner", "owner.accountid", "contributor", "contributor.accountid", "mention", "mention.accountid"]
            },
            {
                label: "Location",
                children: ["space", "parent", "ancestor"]
            },
            {
                label: "Other",
                children: []
            }
        ];

        /**
         *
         * @param fields The array of CQL fields that should be displayed - we expect this to
         *               already exclude selected fields
         * @returns {results} The formatted array of CQL fields where the top level are field
         *                    groups containing a {children} array of the individual fields
         */
        function formatFields(fields) {
            var fieldsObj = fields.reduce(function (obj, field){
                obj[field.fieldName] = field;
                return obj;
            }, {});

            var results = fieldFormat.reduce(function (result, group) {
                var resultGroup = {
                    uiSupport: {
                        label: {
                            translation: group.label
                        }
                    }
                };

                // Populate the input group's child fields
                resultGroup.children = [];
                group.children.forEach(function (childField) {
                    var field = fieldsObj[childField];
                    if (field) {
                        resultGroup.children.push(field);

                        // Remove fields while iterating to get remaining "Other" fields
                        delete fieldsObj[childField];
                    }
                });

                // Populate remaining fields under "Other" section
                if (group.label === "Other" && Object.values(fieldsObj).length > 0) {
                    resultGroup.children = Object.values(fieldsObj);
                }

                // Only include this group in the dropdown if it has fields
                // (e.g. would be empty if user has selected all filter options in this group)
                if (resultGroup.children.length > 0) {
                    result.push(resultGroup);
                }

                return result;
            }, []);

            return results;
        }

        return {
            formatFields: formatFields
        };

    }
)
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-filter-field.js' */
define('confluence-ui-components/js/cql/internal/cql-filter-field',
[
    'jquery',
    'underscore',
    'ajs',
    'confluence-ui-components/js/cql/internal/cql-field-model',
    'confluence-ui-components/js/cql/internal/cql-expression-builder',
    'confluence-ui-components/js/cql/internal/filterfields/cql-filter-field-configs'
],
/**
 * A CQL Filter field is a component that represents a CQL filter in the UI.
 *
 * A CQL filter is a clause such as "space in (key1, key2)" or "title ~ sometitle" in a CQL expression, and can be
 * represented in the UI via three main UI components:
 *
 *   1. Label
 *   2. Description
 *   3. Input control
 *
 * The input control used will depend on the type of field - a space filter might have a SpacePicker control, while a
 * title filter might have a simple text field.
 *
 * Every CQL filter field provides an "asCql" method that takes the current value of the field and returns a CQL clause.
 *
 * @tainted window.Confluence.UI.Components.CQLFilters.Templates
 */
function (
    $,
    _,
    AJS,
    fieldModel,
    expressionBuilder,
    filterFieldConfigs
) {
    'use strict';

    // Temporary until these components are registered with define().
    var fieldTemplates = window.Confluence.UI.Components.CQLFilters.Templates;

    /*
        To ensure that all fields have unique ids for <label for="id">, add a counter suffix to each id.
        This id could be anything - e.g. a UUID - and shouldn't be targeted by any JS or WebDriver code.
     */
    var fieldCounter = 0;

    function makeField(field) {

        var label = fieldModel.getLabel(field);

        var fieldDiv = $(fieldTemplates.baseFilterField({
            label: label,
            field: field,
            counter: fieldCounter++
        }));

        var input = fieldDiv.find('input');
        fieldDiv.data('fieldName', field.fieldName);

        return $.extend({
            input: input,
            element: fieldDiv,
            onChange: function(callback) {
                input.change(callback);
            }
        }, field);
    }

    /**
     * Creates a new filter-field control. The field parameter has:
     * <ul>
     *     <li>fieldName (required): The name of the field (e.g. creator), not i18ned. </li>
     *     <li>valueType (required): The type of the field (e.g. user, space, label, text). </li>
     *     <li>fixed (optional): Determines if the field can be removed - if fixed, no; if not, yes. </li>
     * </ul>
     * @param field the definition of the CQL field to create a component for
     * @param cqlComponent the cql-component instance containing this field
     * @returns {*}
     */
    function build(field, cqlComponent) {

        var uiSupport = field.uiSupport;
        var valueType = uiSupport.valueType;
        var fieldName = field.fieldName;
        if (!valueType) {
            throw new Error("Can't create filter without valueType.");
        }
        if (!fieldName) {
            throw new Error("Can't create filter without fieldName.");
        }

        var config = filterFieldConfigs.getConfig(field);

        var filterField = makeField(field);

        filterField.asCql = _.bind(config.asCqlFunc || function () {
            return expressionBuilder.buildExpression(filterField, this.input.val());
        }, filterField);

        var input = filterField.element.find('input');

        if (typeof config.setupInput === 'function') {
            filterField.setupInput = config.setupInput;
            filterField.setupInput(input, cqlComponent.context);
        }

        filterField.setValues = config.setValues || function (clause) {
            input.val(clause.values.join(','));
        };

        filterField.element.find('.aui-iconfont-remove').click(function () {
            filterField.element.remove();

            // Let the owning component know that this field can be deregistered.
            cqlComponent.removeField(filterField);
        });

        return filterField;
    }

    return {
        build: build
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-filter-select.js' */
define('confluence-ui-components/js/cql/internal/cql-filter-select',
[
    'jquery',
    'underscore',
    'ajs',
    'confluence-ui-components/dark-features',
    'confluence-ui-components/js/cql/internal/cql-ajax',
    'confluence-ui-components/js/cql/internal/cql-field-model',
    'confluence-ui-components/js/cql/internal/cql-filter-format'
],
/**
 * A control for selecting CQL filter fields to add to the CQL component UI.
 *
 * @tainted window.Confluence.UI.Components.CQL.FilterSelect.Templates
 */
function (
    $,
    _,
    AJS,
    DarkFeatures,
    cqlAjax,
    fieldModel,
    format
) {

    'use strict';

    var filterSelectTemplates = window.Confluence.UI.Components.CQL.FilterSelect.Templates;

    /**
     * Builds a filter-select instance.
     *
     * Expected options include:
     *   onSelection - called when a filter is selected
     *   cqlContainer - the jQuery-wrapped DOM element that the filter should append itself to
     *   context - object with the environment the CQL component is running in, may be macro-browser, search-screen
     */
    function build(options) {

        var cqlContainer = options.cqlContainer;
        var cqlFieldContainer = cqlContainer.find('.cql-fields');

        var onSelection = options.onSelection;
        if (!onSelection) {
            throw Error("An onSelection callback must be provided to the FilterSelect.");
        }

        // TODO CRA-421 reinstate or remove.
        //var dupeFieldsAllowed = options.dupeFieldsAllowed || false;

        var $container = $(filterSelectTemplates.container());
        var $trigger = $container.children('button');
        var $inputWrapper = $container.find('.input-wrapper');
        var $input = $container.find('input');

        function showInput(e) {
            e.preventDefault();
            $inputWrapper.removeClass('hidden');    // display the select2 component.
            $trigger.hide();

            // Trigger the select2
            $container.find('.select2-choice').mousedown();
        }
        $trigger.click(showInput);

        function showTrigger() {
            $inputWrapper.addClass('hidden');
            $trigger.show();
        }

        $input.bind('select2-close', function() {
            AJS.debug('CQL Field selector closed');
            showTrigger();

            // If the trigger was shown by cancelling the selector rather than making a selection (in which case the
            // focus would have gone to the newly-added field), then focus the trigger. This makes keyboard navigation
            // consistent when tabbing to the trigger, hitting enter to get the select, then hitting escape to close it.
            // This select2-close binding is invoked before the input-change binding, so delay this check to give the
            // change binding time to run and focus a chosen field.
            setTimeout(function() {
                AJS.log('Checking CQL Field selector focus');
                if (!$(document.activeElement).closest('.cql-filter').length) {
                    AJS.debug('Setting CQL Field selector focus');
                    $trigger.focus();
                }
            }, 1);

        } );

        cqlContainer.append($container);

        function onInputChange(e) {
            // This control reverts to its placeholder when a selection is made (ugh, really?) and it's up to
            // the callee to do what it likes with the field object selected.

            if (!e.added) {
                // We don't expect remove events
                return;
            }

            // Clear the selection and show the placeholder.
            $input.auiSelect2("val", "");

            //// Remove added fields from the list of fields that may be added - we need a reversal for this when
            //// fields are removed in the UI.
            //if (!dupeFieldsAllowed) {
            //    fields = _.reject(fields, function (field) {
            //        return field.fieldName == e.added.fieldName;
            //    });
            //}

            // Let the callee go nuts with the value.
            onSelection(e.added);
            AJS.debug('CQL Field selection made');
            showTrigger();
        }

        function setupInput(fieldsTmp) {
            var fields = fieldsTmp;
            if (options.context.environment !== 'search-screen' && !DarkFeatures.isEnabled('cql.search.screen')) {
                fields = _.reject(fields, function (field) {
                    // CRA-692. Hide Date fields from the macro browser until compact date picker is developed.
                    return field.type === 'date';
                });
            }

            // Remove ignored fields
            fields = _.reject(fields, function(field) {
                return _.contains(options.ignoredFields, field.fieldName);
            });

            function usedField(usedFields, fieldName) {
                return _.contains(usedFields, fieldName);
            }

            function calculateResults() {
                // The displayed fields form a registry of CQL fields "in play". Some fields can be duplicated
                // (i.e. contentRelation="many" and not "one") but the rest should be ignored when generating
                // the list to be presented in the Add Filter control.
                // However, doing the lookup this way could be too slow when typing... let's find out.
                //cqlFieldContainer = cqlFieldContainer || $input.closest('.cql-container');
                if (!cqlFieldContainer[0]) {
                    throw new Error('Why no cql-container?');
                }
                var usedFields = cqlFieldContainer.find('.cql-filter').map(function() {
                    return $(this).data('fieldName');
                });

                var filteredFields = fields.filter(function(field) {
                    // when accountId type field is in use, filter out corresponding user type field.
                    if (field.uiSupport.valueType === 'user' && usedField(usedFields, field.fieldName + '.accountid')) {
                        return false;
                    }
                    // when user type field is in use, filter out corresponding accountId type field.
                    if (field.uiSupport.valueType === 'accountId' && usedField(usedFields, field.fieldName.slice(0, field.fieldName.length - '.accountid'.length))) {
                        return false;
                    }

                    return true;
                });

                // Filter out unused user type fields.
                // If a user is editing an existing macro, and add a new accountId field to it, a macro could have user field 1 and accountId field 2.
                filteredFields = filteredFields.filter(function(field) {
                    var isUsedField = usedField(usedFields, field.fieldName);
                    if (isUsedField) {
                        return true;
                    }
                    return field.uiSupport.valueType !== 'user';
                });

                var results = _.reject(filteredFields, function(field) {
                    //space is rejected as a filter that can be repeated more than once because this component does not
                    //handle it properly, and the cql expression backend does not handle multiple space.type properly as well
                    //see CRA-440, and CONFDEV-36875 for clarification.

                    return usedField(usedFields, field.fieldName) && !_.contains(['label' /*'space'*/], field.fieldName);
                    // TODO CRA-440 use contentRelation returned from server. dT
                    //return field.contentRelation !== 'many' && _.contains(usedFields, field.fieldName);
                });

                results = format.formatFields(results);

                return {
                    results: results,
                    text: fieldModel.getLabel
                };
            }

            $input.auiSelect2({
                id: 'fieldName',
                data: calculateResults,
                formatResult: fieldModel.getLabel,
                formatSelection: fieldModel.getLabel,
                placeholder: "Select filter"
            })
            .change(onInputChange);
        }
        function dieInAFire() {
            // CRA-439 we could show a standard error message / retry, if such a thing existed.
            AJS.log("Couldn't fetch CQL fields - unable to initialise CQL field picker");
        }

        cqlAjax.getFields()
            .done(setupInput)
            .fail(dieInAFire);

        return $input;
    }

    return {
        build: build
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-space-expression-builder.js' */
define('confluence-ui-components/js/cql/internal/cql-space-expression-builder',
[
    'jquery',
    'underscore',
    'confluence-ui-components/js/cql/internal/cql-special-spaces',
    'confluence-ui-components/js/cql/internal/cql-expression-builder'
],
/**
 * Creates CQL expression strings from Space value strings.
 */
function (
    $,
    _,
    specialSpaces,
    expressionBuilder
) {
    'use strict';

    function buildExpressionFromValuesString(value) {
        var val = value.trim();
        if (!val) {
            return undefined;
        }

        var values = val.split(',');

        // Build arrays of "space" and "space.type" values. We could use _.intersection and .difference here but
        // we want to maintain order - so iterate manually.
        var specialKeys = specialSpaces.getKeys();
        var spaces = [];
        var spaceTypes = [];
        _.each(values, function(value) {
            if (value === 'conf_current') {
                spaces.push('currentSpace()');
            }
            else if (_.contains(specialKeys, value)) {
                spaceTypes.push(value);
            }
            else {
                spaces.push(value);
            }
        });

        var expressions = [];
        if (spaceTypes.length) {
            var specialsMap = specialSpaces.getMap();
            spaceTypes = _.map(spaceTypes, function(key) {
                return specialsMap[key];
            });
            if (spaceTypes.indexOf('global') !== -1) {
                expressions.push(expressionBuilder.buildEqualityExpressionFromValuesString('space.type', '-personal'));
                spaceTypes = _.filter(spaceTypes, function(spaceType) { return spaceType !== 'global'; });
            }
            if (spaceTypes.length > 0) {
                expressions.push(expressionBuilder.buildEqualityExpressionFromValuesArray('space.type', spaceTypes));
            }
        }
        if (spaces.length) {
            expressions.push(expressionBuilder.buildEqualityExpressionFromValuesArray('space', spaces));
        }
        // e.g. "space.type = 'global'" or "space in ('foo','bar')"
        if (expressions.length === 1) {
            return expressions[0];
        }

        // e.g. "(space.type = 'global' or space in ('foo','bar'))"
        return '(' + expressions.join(' or ') + ')';
    }

    return {
        buildExpressionFromValuesString: buildExpressionFromValuesString
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-expression-builder.js' */
define('confluence-ui-components/js/cql/internal/cql-expression-builder',
[
    'jquery',
    'underscore'
],
/**
 * Creates CQL expression strings from key-value pairs.
 */
function (
    $,
    _
) {
    'use strict';

    /**
     * Wraps a string with double-quotes.
     *
     * Used when generating CQL expressions to avoid spaces and other characters leaking out of expression values into
     * the CQL string.
     *
     * @param str input
     * @returns {string} input with surrounding quotes
     */
    function wrapWithQuotes(str) {
        if (_.contains(['currentContent()', 'currentSpace()'], str)) {
            return str;  // TODO should flag function values in the UI so that they can be skipped properly.
        }
        return '"' + escapeQuotes(str) + '"';
    }

    function escapeQuotes(str) {
        // The replacement needs to have a "\" backslash present, not just an escaped double-quote.
        return str.replace(/"/g, '\\"');
    }

    function buildTextExpression(key, valuesStr) {
        var val = valuesStr.trim();
        if (!val) {
            return undefined;
        }

        if(key==="title" || key==="text") {
            if (val.length > 1 && val.charAt(0) === '-') {
                return key + " !~ " + wrapWithQuotes(val.substr(1))
            }
        }

        return key + " ~ " + wrapWithQuotes(val);
    }

    function makeValueMap(values) {
        var map = {
            '+' : [],
            '-' : [],
            ''  : []
        };
        _.each(values, function(value) {
            var prefix = value.charAt(0);
            if (prefix === '+') {
                map['+'].push(value.substring(1));
            } else if (prefix === '-') {
                map['-'].push(value.substring(1));
            } else {
                map[''].push(value);
            }
        });
        return map;
    }

    function makePlusCql(fieldName, values) {
        var expressions = _.map(values, function (value) {
            return fieldName + ' = ' + wrapWithQuotes(value);
        });
        return expressions.join(' AND ');
    }

    function makeCqlWithOperator(fieldName, values, include) {
        if (values.length === 0) {
            return '';
        }
        var wrappedValues = _.map(values, wrapWithQuotes);

        var operator;
        if (wrappedValues.length === 1) {
            operator = include ? " = " : " != ";
            return fieldName + operator + wrappedValues[0];
        }

        var wrappedValuesStr = wrappedValues.join(',');
        operator = include ? ' in ' : ' not in ';
        return fieldName + operator + "(" + wrappedValuesStr + ")";
    }

    function makeMinusCql(fieldName, values) {
        return makeCqlWithOperator(fieldName, values, false);
    }

    function makeRegularCql(fieldName, values) {
        return makeCqlWithOperator(fieldName, values, true);
    }

    function buildEqualityExpressionFromValuesArray(fieldName, values) {
        var map = makeValueMap(values);
        var cqls  = [];
        var plusCql = makePlusCql(fieldName, map['+']);
        if (plusCql) {
            cqls.push(plusCql);
        }
        var regularCql = makeRegularCql(fieldName, map['']);
        if (regularCql) {
            cqls.push(regularCql);
        }
        var minusCql = makeMinusCql(fieldName, map['-']);
        if (minusCql) {
            cqls.push(minusCql);
        }

        return cqls.join(' AND ');
    }

    function buildEqualityExpressionFromValuesString(fieldName, value) {
        var val = value.trim();
        if (!val) {
            return undefined;
        }

        var values = val.split(',');
        values = _.map(values, function(value) {
            return value.trim();
        });
        return buildEqualityExpressionFromValuesArray(fieldName, values);
    }

    function buildExpression(field, valueStr) {
        if (field.type === 'equality') {
            return buildEqualityExpressionFromValuesString(field.fieldName, valueStr);
        }

        if (field.type === 'text') {
            return buildTextExpression(field.fieldName, valueStr);
        }

        throw new Error('buildExpression does not yet support type: ' + field.type);
    }

    return {
        buildExpression: buildExpression,
        buildEqualityExpressionFromValuesString: buildEqualityExpressionFromValuesString,
        buildEqualityExpressionFromValuesArray: buildEqualityExpressionFromValuesArray,
        makeValueMap: makeValueMap,
        makePlusCql: makePlusCql,
        makeMinusCql: makeMinusCql,
        makeRegularCql: makeRegularCql
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-space-type-expression-converter.js' */
define('confluence-ui-components/js/cql/internal/cql-space-type-expression-converter',
[
    'underscore',
    'confluence-ui-components/js/cql/internal/cql-special-spaces'
],
/**
 * Converts space.type CQL expressions into space expressions for use in a CQL.FilterField.
 */
function (
    _,
    specialSpaces
) {
    'use strict';

    /**
     * Convert a single space.type expression into a space one.
     *
     * @param spaceTypeExpression CQL expression to convert
     * @param spaceField CQL space field definition
     * @returns object a space CQL expression
     */
    function convert(spaceTypeExpression, spaceField) {
        var resultField = _.clone(spaceField);
        var resultValues = _.map(spaceTypeExpression.values, specialSpaces.getUIValue);

        var isGlobal = spaceTypeExpression.negate && resultValues.length == 1 && resultValues[0] === 'conf_personal';
        return {
            field: resultField,
            values: isGlobal ? [ 'conf_global' ] : resultValues,
            negate: isGlobal ? false : spaceTypeExpression.negate
        };
    }

    return {
        convert: convert
    };
});

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-space-expression-aggregator.js' */
define('confluence-ui-components/js/cql/internal/cql-space-expression-aggregator',
[
    'underscore',
    'confluence-ui-components/js/cql/internal/cql-space-type-expression-converter'
],
/**
 * SpaceExpressionAggregator takes CQL expressions that may include space.type and space expressions, and aggregates
 * those expressions into a single space expression for use in a CQL.FilterField.
 */
function (
    _,
    spaceTypeExpressionConverter
) {
    'use strict';

    /**
     * Clauses with field "space.type" need turning into "space" expressions; this means combining with any existing
     * "space" expressions.
     *
     * @param expressions array of CQL expressions to aggregate
     * @param spaceField CQL space field definition, required when creating space expressions
     * @returns array of aggregated CQL expressions
     */
    function aggregate(expressions, spaceField) {

        var spaceTypeExpressions = _.filter(expressions, function (expression) {
            return expression.field.fieldName === 'space.type';
        });

        if (spaceTypeExpressions.length === 0) {
            // Nothing to aggregate, return.
            return expressions;
        }

        if (spaceTypeExpressions.length > 1) {
            throw Error("Only a single space.type expression is supported.");
        }

        var convertedExpression = spaceTypeExpressionConverter.convert(spaceTypeExpressions[0], spaceField);

        var spaceExpressions = _.filter(expressions, function (expression) {
            return expression.field.fieldName === 'space';
        });
        expressions = _.difference(expressions, spaceTypeExpressions);


        if (spaceExpressions.length) {
            // Combine the space type expression with the first space
            spaceExpressions[0] = combineSpaceExpressions(spaceExpressions[0], convertedExpression);
        } else {
            expressions.push(convertedExpression);
        }

        return expressions;
    }

    /**
     * Combines the values of a second expression into the values of a first one.
     *
     * It is assumed that the expressions need connecting with "OR"s and not with "AND"s.
     *
     * @returns a combined space CQL expression
     */
    function combineSpaceExpressions(expression1, expression2) {
        // TODO - could test for matching fieldNames...
        expression1.values = expression1.values.concat(expression2.values);
        return expression1;
    }

    return {
        aggregate: aggregate,
        combineSpaceExpressions: combineSpaceExpressions
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-set-value-helper.js' */
define('confluence-ui-components/js/cql/internal/cql-set-value-helper',
[
    'jquery'
],
/**
 * Sets values into a CQL filter input field and resolves the returned deferred object when the change event has been
 * fired on the input field, indicating it has resolved any ajax requests it needed to correctly populate the field
 */
function ($) {
    'use strict';

    function setValues($input, values) {
        var fieldDeferred = $.Deferred();
        $input.on('change', function() {
            fieldDeferred.resolve();
        });

        // sanitise `values` input as this can come from a url param and select2 val does not do any encoding.
        values = values.map(function(value) {
            return $('<div/>').text(value).html()
        });

        var triggerChangeEvent = true;
        $input.select2("val", values, triggerChangeEvent);
        return fieldDeferred;
    }

    return {
        setValues: setValues
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-date-expression-aggregator.js' */
define('confluence-ui-components/js/cql/internal/cql-date-expression-aggregator',
[
    'underscore',
    'confluence-ui-components/js/cql/internal/cql-space-type-expression-converter'
],
/**
 * Takes multiple cql expressions for a single date field
 * (e.g. the parsed model for "created >= 2015-06-09 and created <= 2015-06-10")
 * and wraps them in a single expression that can be passed to the date filter field.
 */
function (
    _
) {
    'use strict';

    function nestExpression(expression) {
        return {
            field: expression.field,
            expressions: [expression]
        };
    }

    function aggregate(expressions) {

        var aggregated = [];
        var nestedExpressions = {};

        expressions.forEach(function (expression) {
            var fieldName = expression.field.fieldName;

            if (expression.field.type !== 'date') {
                // No-op : just copy the expression across.
                aggregated.push(expression);
            } else {
                if (!nestedExpressions[fieldName]) {
                    var nestedExpression = nestExpression(expression);
                    nestedExpressions[fieldName] = nestedExpression;

                    // Add to aggregated to maintain field order.
                    aggregated.push(nestedExpression);
                } else {
                    nestedExpressions[fieldName].expressions.push(expression);
                }
            }
        });

        return aggregated;
    }

    return {
        aggregate: aggregate
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-negation-converter.js' */
define('confluence-ui-components/js/cql/internal/cql-negation-converter',
[
    'underscore'
],
/**
 * CqlNegationConverter takes CQL expressions that include negation queries (!= or notin)
 * and converts them to equality (= or in) queries with the -foo notation for the cql ui
 */
function (
    _
) {
    'use strict';

    function negateValues(expression) {
        expression.values = _.map(expression.values, function (value) {
            return "-" + value;
        });
    }

    /**
     * Converts expressions with exclusion operators to -foo exclusion notation
     *
     * @param expression CQL expression
     * @returns a CQL expression
     */
    function convert(expression) {
        var newExpression = $.extend({}, expression);
        if (newExpression.field.type === "equality") {
            if (newExpression.operator === "!=") {
                newExpression.operator = "=";
                negateValues(newExpression);
            } else if (newExpression.operator === "notin") {
                newExpression.operator = "in";
                negateValues(newExpression)
            }
        }
        return newExpression;
    }

    return {
        convert: convert
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-negation-aggregator.js' */
define('confluence-ui-components/js/cql/internal/cql-negation-aggregator',
[
    'underscore',
    'confluence-ui-components/js/cql/internal/cql-negation-converter'
],
/**
 * Cql Negation Aggregator takes CQL expressions that include negation queries (!= or notin),
 * converts them to equality (= or in) queries with the -foo notation for the cql ui, and then
 * joins them with any existing equality queries.
 */
function (
    _,
    negationConverter
) {
    'use strict';

    /**
     * Aggregates expressions with exclusion operators.
     *
     * @param expressions an array of CQL expressions
     * @returns Array of CQL expressions
     */
    function aggregate(expressions) {
        // To maintain field order when creating final expression array.
        var orderedFieldNames = [];

        // Map of arrays of expressions, grouped by fieldName
        var expressionsMap = {};
        var negatedExpressionsMap = {};

        expressions.forEach(function(expression) {
            var fieldName = expression.field.fieldName;
            if (!_.contains(orderedFieldNames, fieldName)) {
                // First time this field has been encountered - add to array and init map values.
                orderedFieldNames.push(fieldName);
                expressionsMap[fieldName] = [];
                negatedExpressionsMap[fieldName] = [];
            }

            var converted = negationConverter.convert(expression);
            if (converted.operator !== expression.operator) {
                negatedExpressionsMap[fieldName].push(converted);
            } else {
                expressionsMap[fieldName].push(converted);
            }
        });

        // Mapping is complete; now collapse to an array.
        var result = [];
        orderedFieldNames.forEach(function(fieldName) {
            var combinedArray = combineArrays(expressionsMap[fieldName], negatedExpressionsMap[fieldName]);
            result = result.concat(combinedArray);
        });

        return result;
    }

    function combineArrays(plainExpressions, negatedExpressions) {
        if (!negatedExpressions.length) {
            return plainExpressions;
        }

        var firstExpression = plainExpressions[0];
        if (!firstExpression) {
            firstExpression = negatedExpressions[0];
            negatedExpressions = _.rest(negatedExpressions);
        }

        // Combine '-' values into the first expression.
        negatedExpressions.forEach(function (expression) {
            firstExpression.values = firstExpression.values.concat(expression.values);
        });

        if (firstExpression.operator === '=' && firstExpression.values.length > 1) {
            firstExpression.operator = 'in';
        }

        return [firstExpression].concat(_.rest(plainExpressions));
    }

    return {
        aggregate: aggregate
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/internal/cql-ignored-field-expression-converter.js' */
define('confluence-ui-components/js/cql/internal/cql-ignored-field-expression-converter',
[],
/**
 * CqlIgnoredFieldExpressionConverter takes in CQL expressions and returns a subset of them removing fields we wish to
 * 'ignore'
 */
function () {
    'use strict';

    function filterExpressionByFieldName(expression, fieldNames, include) {
        if (fieldNames) {
            expression = expression.filter(function (expressionFragment) {
                if (fieldNames.indexOf(expressionFragment.field.fieldName) > -1) {
                    return include;
                }
                return !include;
            });
        }
        return expression;
    }

    /**
     * Gets fields from CQL expressions by field name
     *
     * @param expression CQL expression
     * @returns a CQL expression
     */
    function getFieldsByName(expression, fieldNames) {
       return filterExpressionByFieldName(expression, fieldNames, true);
    }

    /**
     * Removes fields from CQL expressions by field name
     *
     * @param expression CQL expression
     * @returns a CQL expression
     */
    function removeFieldsByName(expression, fieldNames) {
        return filterExpressionByFieldName(expression, fieldNames, false);
    }

    return {
        removeFieldsByName: removeFieldsByName,
        getFieldsByName: getFieldsByName
    };
});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:cql', location = 'js/cql/cql-component.js' */
define('confluence-ui-components/js/cql/cql-component',
[
    'jquery',
    'underscore',
    'ajs',
    'confluence-ui-components/js/cql/internal/cql-ajax',
    'confluence-ui-components/js/cql/internal/cql-filter-field',
    'confluence-ui-components/js/cql/internal/cql-filter-select',
    'confluence-ui-components/js/cql/internal/cql-field-model',
    'confluence-ui-components/js/cql/internal/cql-space-expression-aggregator',
    'confluence-ui-components/js/cql/internal/cql-date-expression-aggregator',
    'confluence-ui-components/js/cql/internal/cql-negation-aggregator',
    'confluence-ui-components/js/cql/internal/cql-ignored-field-expression-converter'
],
/**
 * A CQL-generating component that combines CQL Filter fields and an Add Filter button to display and store CQL
 * clauses.
 *
 * @tainted window.Confluence.UI.Components.CQL.Templates
 */
function(
    $,
    _,
    AJS,
    cqlAjax,
    filterField,
    filterSelect,
    fieldModel,
    spaceExpressionAggregator,
    dateExpressionAggregator,
    negationAggregator,
    ignoredFieldExpressionConverter
) {

    'use strict';

    var templates = window.Confluence.UI.Components.CQL.Templates;

    /**
     * Walks CQL-flagged fields in the Macro details form and aggregates the clauses.
     */
    function generateCqlMacroParamValue(fieldRegistry) {
        var clauses = [];
        _.each(fieldRegistry, function (fieldArray) {
            fieldArray.forEach(function (field) {
                if (!field) {
                    return;  // can happen if fields have been removed
                }

                var cqlClause = field.asCql();
                if (cqlClause) {
                    clauses.push(cqlClause);
                }
            });
        });

        return clauses.join(" and ");
    }

    function findFieldByFieldName(fields, fieldName) {
        return _.find(fields, function (item) {
            return item.fieldName === fieldName;
        });
    }

    function build(options) {

        var context = options.context || {
            environment: 'macro-browser'  // will be passed in the future, and this default can go
        };

        var defaultFieldNames = options.defaultFieldNames;
        if (!defaultFieldNames) {
            // TODO CRA-609 options.defaultFieldNames will be going away soon, at which this line
            // becomes the default assignment. dT
            defaultFieldNames = options.defaultFields ? options.defaultFields.split(',') : [];
        }

        var $cqlContainer = $(templates.container());
        if (options.container) {
            // Appending the container to the DOM early allows bindings up the DOM tree to be triggered as this
            // component is built.
            $(options.container).append($cqlContainer);
        }

        var cqlFieldsContainer = $cqlContainer.find('.cql-fields');

        // WARNING - async land! We need the field definitions and CQL clauses
        // before we can display their UI components successfully.
        var clauseREST;
        var cql = options.value || options.defaultValue;
        if (cql) {
            // Need to parse the CQL into fields we can display.
            clauseREST = cqlAjax.parseClauses(cql);
        } else {
            clauseREST = new $.Deferred();
            clauseREST.resolve();
        }

        var fieldRegistry = {};
        var ignoredFields = {};

        var loading = new $.Deferred();
        // Triggered when any CQL field changes, calls the callback function without the current CQL string value.
        // Call component.getValue to get the value as desired.
        var changeCallback = options.onChange || function() {};

        function removeField(fieldComponent) {
            var fieldName = fieldComponent.fieldName;
            fieldRegistry[fieldName] = _.without(fieldRegistry[fieldName], fieldComponent);
            if (fieldRegistry[fieldName].length === 0) {
                delete fieldRegistry[fieldName];
                changeCallback();
            }
        }

        // t is "this", the instance object to be returned from this builder.
        var t = {
            element: $cqlContainer,
            loading: loading,
            context: options.context || {
                // The place where this UI component is located, currently
                // 'macro-browser' or 'search-screen'
                environment: 'macro-browser',
                // The type of search results that are expected, currently
                // includes 'content', 'all', 'user', 'space'
                searchType: 'content'
            },

            /**
             * Return the CQL filter expressions represented by this components Filter fields.
             * @returns String
             */
            getValue: function() {
                return generateCqlMacroParamValue(fieldRegistry);
            },

            getIgnoredFields: function() {
                return ignoredFields;
            },

            removeField: removeField,

            // TODO - temp var to allow Steve demo without updating macro-browser.js in core
            fieldArrays: fieldRegistry,
            fieldRegistry: fieldRegistry
        };

        function addComponent(field) {
            var fieldComponent = filterField.build(field, t);

            fieldComponent.onChange(changeCallback);

            // Register the component
            var fieldName = field.fieldName;
            fieldRegistry[fieldName] = fieldRegistry[fieldName] || [];
            fieldRegistry[fieldName].push(fieldComponent);

            // Gives calling code a chance to manipulate the element before it is added to the DOM.
            $cqlContainer.trigger('cql-field-adding', fieldComponent);

            // Add to the UI
            var $lastMatchingField = cqlFieldsContainer.find('.cql-field-' + fieldName + ':last');
            if ($lastMatchingField.length) {
                // Put this field after other fields with the same name.
                $lastMatchingField.after(fieldComponent.element);
            } else {
                // First field with this name - add to end.
                cqlFieldsContainer.append(fieldComponent.element);
            }

            return fieldComponent;
        }

        // Retrieve a component from the registry - may return undefined.
        function getComponent(field, index) {
            index = index || 0;
            var fieldName = field.fieldName;

            return fieldRegistry[fieldName] && fieldRegistry[fieldName][index];
        }

        var fields;

        function loadClauses(clauses) {
            var loadClausesDeferred = $.Deferred();
            if (!clauses) {
                loadClausesDeferred.resolve();
                return loadClausesDeferred;
            }

            // To handle cases where the same field appears multiple times, e.g. "label = foo and label = bar"
            var clauseIndex = {};
            function nextClauseIndex(fieldName) {
                var index = clauseIndex[fieldName];
                if (typeof index === 'number') {
                    clauseIndex[fieldName] = index + 1;
                } else {
                    clauseIndex[fieldName] = 0;
                }
                return clauseIndex[fieldName];
            }

            // Existing data needs filling in the fields, and new fields may need to be added to the UI.

            // CQL expressions may not map 1-to-1 with UI fields, so perform any necessary aggregation.
            var spaceField = _.findWhere(fields, { fieldName: 'space' });
            clauses = spaceExpressionAggregator.aggregate(clauses, spaceField);
            clauses = dateExpressionAggregator.aggregate(clauses);
            clauses = negationAggregator.aggregate(clauses);
            ignoredFields = ignoredFieldExpressionConverter.getFieldsByName(clauses, options.ignoredFields);
            clauses = ignoredFieldExpressionConverter.removeFieldsByName(clauses, options.ignoredFields);

            var fieldDeferreds = [];
            _.each(clauses, function (clause) {
                /* Clause object has: field, values, e.g.
                 {
                     field: {
                         fieldName: "label",
                         type: "equality",
                         valueType: "label",
                         supportedOps: [ ]
                     },
                     values: [
                        "foo"
                     ]
                 }
                 */
                var fieldName = clause.field.fieldName;

                // Find the "real" field in the field map because the field returned from the clause parser
                // doesn't include i18n information.
                var field = findFieldByFieldName(fields, fieldName);

                // Some fields like "Label" may appear multiple times. Add new components as necessary.
                var index = nextClauseIndex(fieldName);
                var fieldComponent = getComponent(field, index) || addComponent(field);

                // The clause may hold values in multiple properties (e.g. functionValues) so pass in the whole
                // thing.
                var fieldDeferred = fieldComponent.setValues(clause);
                // Field components return a deferred which is resolved when values are set
                if (fieldDeferred) {
                    fieldDeferreds.push(fieldDeferred);
                }
            });

            // Once all fields have resolved their deferred calls, resolve our own deferred object
            $.when.apply($, fieldDeferreds).then(function () {
                loadClausesDeferred.resolve();
            });
            return loadClausesDeferred;
        }

        function showError(failedCql) {
            var title, body;
            if (failedCql) {
                // Failed during CQL parse AJAX
                var escapedCql = _.escape(failedCql);  // nice try, XSS fiend!
                title = "We can\'t load your filters";
                body = AJS.format("Curses! We had trouble with \"{0}\". Try refreshing the page, but you may need to re-enter your macro parameters.", escapedCql);
            } else {
                // Failed during field lookup, super-rare.
                title = "We couldn\'t load the macro";
                body = "If you refresh your page, we\'ll give it another shot.";
            }
            AJS.messages.error(".cql-error-container", {
                title: title,
                body: body,
                closeable: true
            });
        }

        /*
            Activate a newly-created field.
         */
        function focusComponent(fieldComponent) {

            // Multi select fields are triggered by a click event on the inner <input> element
            // Single select fields are triggered via a mousedown event on the inner <a> element
            var $input;
            // Pick list, don't focus the input field
            if (fieldComponent.element.find('.aui-nav-selected').length !== 0) {
                return;
            }
            if (fieldComponent.element.find(".select2-container-multi").length !== 0) {
                // Select2 multi-select
                $input = fieldComponent.element.find('input.select2-input');
                // focus() is required because not all fields response to the click trigger.
                $input.focus().click();
            } else {
                // Select2 single-select
                $input = fieldComponent.element.find('a.select2-choice.select2-default');
                if (!$input.length) {
                    // Just a text or other input field?
                    $input = $(':input:visible', fieldComponent.element).first();
                }
                if (!$input.length) {
                    AJS.log("Unable to focus CQL field: " + fieldComponent.fieldName);
                }
                $input.focus().mousedown();
            }
        }

        /*
            Called when a selection is made from the filterSelect component. Adds the new field and focuses it.
         */
        function fieldSelectedForAddition(field) {
            // Fields added from the filter-select can always be removed again - they are not fixed.
            var unfixed = $.extend({}, field, { fixed: false });
            var fieldComponent = addComponent(unfixed);

            focusComponent(fieldComponent);
        }

        function loadFields(result) {

            // Get the fields into a scope that other functions can access.
            fields = result;

            defaultFieldNames.forEach(function(fieldName) {
                var field = findFieldByFieldName(fields, fieldName);
                if (!field) {
                    throw Error("Unknown fieldname: " + fieldName);
                }

                // Default fields cannot be removed from the UI. Deep clone the common field so that other instances
                // of this field aren't set as fixed.
                var fixedField = JSON.parse(JSON.stringify(field));
                fixedField.fixed = true;

                // Override label for default CQL label fields
                if (fixedField.fieldName === "label") {
                    fieldModel.setLabel(fixedField, "Add label(s)");
                }
                addComponent(fixedField);
            });

            filterSelect.build({
                onSelection: fieldSelectedForAddition,
                cqlContainer: $cqlContainer,
                context: context,
                ignoredFields: options.ignoredFields
            });

            // The clause AJAX may already be resolved but we delay the callback until the fields are known.
            clauseREST
                .done(function (clauses) {
                    loadClauses(clauses).done(function () {
                        loading.resolve();
                    })
                })
                .fail(function() {
                    // On the search screen don't hit the user with multiple error messages when the CQL in the
                    // URL cannot be parsed: they'll get a parse error message in the search result area.
                    if (context.environment === 'search-screen') {
                        AJS.log("Error parsing CQL param from search screen URL: " + options.value);
                    } else {
                        showError(options.value);
                    }
                    loading.resolve();
                });
        }

        cqlAjax.getFields()
            .done(loadFields)
            .fail(function() {
                showError();
            });

        return t;
    }

    return {
        build: build
    };

});

}catch(e){WRMCB(e)};