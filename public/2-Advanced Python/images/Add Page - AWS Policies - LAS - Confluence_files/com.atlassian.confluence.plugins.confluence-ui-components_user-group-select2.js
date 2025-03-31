WRMCB=function(e){var c=console;if(c&&c.log&&c.error){c.log('Error running batched script.');c.error(e);}}
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-ui-components:user-group-select2', location = '/js/user-group-select2.js' */
define('confluence-ui-components/js/user-group-select2',
[
    'ajs',
    'confluence/legacy',
    'jquery',
    'confluence/api/constants'
],
function (
    AJS,
    Confluence,
    $,
    CONSTANTS
) {
    'use strict';

    /**
     * Locates inputs marked as multi-user autocompletes in the container and initialises them.
     *
     * @param scope to find unbound autocomplete inputs in
     */
    function bind(scope) {
        scope = scope || document.body;
        var showNoResultsIfAllResultsDisabled = function() {
            var $results = $('.select2-drop-active > .select2-results');
            if ($results.children('.select2-result-selectable').length === 0 &&
                $results.children('.select2-disabled').length) {

                $results.append('<li class="select2-no-results">' +
                    AJS.escapeHtml("No matches found") + '</li>');
            }
        };

        $("input.autocomplete-multiusergroup[data-autocomplete-bound != 'true']", scope).each(function() {
            var picker = $(this);
            picker.attr('data-autocomplete-bound', 'true');
            var includeGroups = picker.attr('data-include-groups');
            var defaultProfilePic = CONSTANTS.CONTEXT_PATH + "/images/icons/profilepics/default.png";
            picker.auiSelect2({
                multiple: true,
                minimumInputLength: 2,
                formatInputTooShort: function () {
                    return includeGroups ? "Start typing to search for a user or group"
                        : "Start typing to search for a user";
                },
                ajax: {
                    transport: function(opts) {
                        // Workaround for Select2 bug: https://github.com/ivaynberg/select2/issues/381
                        // Select2 does not display "no results found" if the only results are already selected.
                        var success = opts.success;
                        delete opts.success;

                        return $.ajax.apply($.ajax, arguments).done(success).done(showNoResultsIfAllResultsDisabled);
                    },
                    data: function (searchTerm) {
                        return {
                            "max-results": 6,
                            query: searchTerm
                        };
                    },
                    dataType: 'json',
                    url: Confluence.getContextPath() + "/rest/prototype/1/search/user" + (includeGroups ? "-or-group" : "")  + ".json",
                    results: function (data) {
                        var results = [];
                        $.each(data.result, function () {
                            if (this.type === "user" && includeGroups && this.accountId) {
                                results.push({
                                    id: this.accountId,
                                    accountId: this.accountId,
                                    text: this.title,
                                    imgSrc: this.thumbnailLink && this.thumbnailLink.href ? this.thumbnailLink.href : defaultProfilePic,
                                    entity: this
                                });
                            } else if (this.type === "user") {
                                results.push({
                                    id: this.username,
                                    text: this.title,
                                    imgSrc: this.thumbnailLink && this.thumbnailLink.href ? this.thumbnailLink.href : defaultProfilePic,
                                    entity: this
                                });
                            } else {
                                results.push({
                                    id: this.name,
                                    text: this.name,
                                    imgSrc: CONSTANTS.CONTEXT_PATH + "/images/icons/avatar_group_48.png",
                                    entity: this
                                });
                            }
                        });
                        return {
                            results: results
                        };
                    },
                    quietMillis: 300
                },
                formatResult: function (result) {
                    if (result.accountId) {
                        return Confluence.UI.Components.UserSelect2.avatarWithNameAccountId({
                            size: 'xsmall',
                            displayName: result.text,
                            userId: result.accountId,
                            avatarImageUrl: result.imgSrc
                        });
                    }
                    return Confluence.UI.Components.UserGroupSelect2.avatarWithName({
                            size: 'xsmall',
                            displayName: result.text,
                            userId: result.id,
                            avatarImageUrl: result.imgSrc
                        });
                },
                // common.Widget.avatarWithName handles escaping so this doesn't have to
                escapeMarkup: function (markup) {
                    return markup;
                },
                formatSelection: function(result) {
                    if (result.accountId) {
                        return Confluence.UI.Components.UserSelect2.avatarWithNameAccountId({
                            size: 'xsmall',
                            displayName: result.text,
                            userId: result.accountId,
                            avatarImageUrl: result.imgSrc
                        });
                    }
                    return Confluence.UI.Components.UserGroupSelect2.avatarWithName({
                            size: 'xsmall',
                            displayName: result.text,
                            userId: result.id,
                            avatarImageUrl: result.imgSrc
                        });
                },
                dropdownCssClass: 'users-dropdown',
                containerCssClass: 'users-autocomplete',
                hasAvatar: true
            });

            // Logged in user will appear by default if this attribute is defined
            if (!picker.data("autofill-user"))
                return;

            var loggedInUser = AJS.Meta.get('remote-user'),
                loggedInUserFullName = AJS.Meta.get('current-user-fullname'),
                loggedInUserAvatarUrl = AJS.Meta.get('current-user-avatar-uri-reference');

            if (loggedInUser && loggedInUserFullName && loggedInUserAvatarUrl) {
                picker.auiSelect2('data',
                    [{id: loggedInUser, accountId: AJS.Meta.get('atlassian-account-id'), text: loggedInUserFullName, imgSrc: loggedInUserAvatarUrl}]
                );
            }
        });
    };

    return {
        bind: bind
    }
});

}catch(e){WRMCB(e)};