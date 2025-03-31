WRMCB=function(e){var c=console;if(c&&c.log&&c.error){c.log('Error running batched script.');c.error(e);}}
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-roadmap-plugin:roadmap-editor-toolbar-view-resources', location = 'view/roadmap-editor/toolbar/toolbar-templates.soy' */
// This file was automatically generated from toolbar-templates.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.Templates.Roadmap.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.Templates == 'undefined') { Confluence.Templates = {}; }
if (typeof Confluence.Templates.Roadmap == 'undefined') { Confluence.Templates.Roadmap = {}; }


Confluence.Templates.Roadmap.toolbar = function(opt_data, opt_ignored) {
  return '<div id="roadmap-editor-toolbar" class="aui-toolbar2"><div class="aui-toolbar2-inner"><div class="aui-toolbar2-group"><div class="aui-toolbar2-primary">' + aui.buttons.buttons({content: '' + aui.buttons.button({id: 'toolbar-button-add-lane', text: ' ' + soy.$$escapeHtml('Add lane'), iconType: 'aui', iconClass: 'aui-icon-small aui-iconfont-add', iconText: 'Add'}) + aui.buttons.button({id: 'toolbar-button-add-bar', text: ' ' + soy.$$escapeHtml('Add bar'), iconType: 'aui', iconClass: 'aui-icon-small aui-iconfont-add', iconText: 'Add'}) + aui.buttons.button({id: 'toolbar-button-add-marker', text: ' ' + soy.$$escapeHtml('Add marker'), iconType: 'aui', iconClass: 'aui-icon-small aui-iconfont-add', iconText: 'Add'})}) + '</div><div class="aui-toolbar2-secondary">' + Confluence.Templates.Roadmap.timelineOptionsForm(null) + '</div></div></div></div>';
};
if (goog.DEBUG) {
  Confluence.Templates.Roadmap.toolbar.soyTemplateName = 'Confluence.Templates.Roadmap.toolbar';
}


Confluence.Templates.Roadmap.timelineOptionsForm = function(opt_data, opt_ignored) {
  return '' + aui.form.form({id: 'timeline-options-form', action: '#', content: '<fieldset>' + aui.form.selectField({id: 'timeline-display-options-select', labelContent: '' + soy.$$escapeHtml('View by'), options: [{text: 'Months', value: 'MONTH'}, {text: 'Weeks', value: 'WEEK'}], extraClasses: 'view-by'}) + aui.form.textField({id: 'timeline-startdate-input', name: 'startDate', isRequired: true, extraClasses: 'roadmap-toolbar-date start-date aui-date-picker'}) + ' - ' + aui.form.textField({id: 'timeline-enddate-input', name: 'endDate', isRequired: true, extraClasses: 'roadmap-toolbar-date end-date aui-date-picker'}) + '<div class="field-group timeline-field-group-error"><div id="roadmap-timeline-error" class="error"></div></div></fieldset>'});
};
if (goog.DEBUG) {
  Confluence.Templates.Roadmap.timelineOptionsForm.soyTemplateName = 'Confluence.Templates.Roadmap.timelineOptionsForm';
}

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-roadmap-plugin:roadmap-editor-toolbar-view-resources', location = 'view/roadmap-editor/toolbar/toolbar.js' */
(function ($, _) {
    window.Roadmap = window.Roadmap || {};
    Roadmap.ToolbarView = Backbone.View.extend({
        className: 'roadmap-toolbar',
        events: {
            'click #toolbar-button-add-bar': 'onAddBarClick',
            'click #toolbar-button-add-lane': 'onAddLaneClick',
            'click #toolbar-button-add-marker': 'onAddMarkerClick',
            'change #timeline-display-options-select': 'onTimelineOptionChange'
        },
        initialize: function () {
            _.bindAll(this, 'render');
        },

        render: function () {
            // This demonstrate you how to use SOY template in View
            $(this.$el).html(Confluence.Templates.Roadmap.toolbar());
            this._initVariables();
            this._setupTimelineOptionsForm();
            return this;
        },

        /**
         * Add new Bar to the first Lane
         */
        onAddBarClick: function (e) {
            e.preventDefault();

            var firstLane = this.model.get('lanes').at(0); // by default, use first lane
            var bars = firstLane.get('bars');

            var timeline = this.model.get('timeline');
            var startDateTimelineActual = this.model.get('timeline').get('startDate');
            var mStartDateTimelineBeginWeekOrMonth = timeline.get('displayOption') === Roadmap.TIMELINE_DISPLAY_OPTION.MONTH
                ? moment(startDateTimelineActual).startOf('month')
                : moment(startDateTimelineActual).startOf('isoWeek');

            bars.add(new Roadmap.Bar({
                rowIndex: firstLane.getNumberOfRows(),
                startDate: mStartDateTimelineBeginWeekOrMonth.toDate()
            }));
        },

        /**
         * Append new Lane
         */
        onAddLaneClick: function (e) {
            e.preventDefault();

            var lanes = this.model.get('lanes'); // Draft code, need more validate here
            lanes.add(new Roadmap.Lane());
            // focus off of the add lane button because if not, focus is trapped on
            // the modal buttons when trying to rename the lane immediately after adding
            e.target.blur();
        },

        onAddMarkerClick: function (e) {
            var markers = this.model.get('markers');
            var timeline = this.model.get('timeline');
            var mStartDateTimeline = moment(timeline.get('startDate'));
            var mStartDateToRender = timeline.get('displayOption') === Roadmap.TIMELINE_DISPLAY_OPTION.MONTH
                ? mStartDateTimeline.date(15)
                : mStartDateTimeline.isoWeekday(4);

            markers.add(new Roadmap.Marker({
                markerDate: mStartDateToRender.toDate()
            }));
        },

        onTimelineOptionChange: function (e) {
            var timeline = this.model.get('timeline');
            timeline.set({displayOption: this.$timelineSelect.val()});
        },

        _initVariables: function () {
            this.$timelineForm = this.$el.find('#timeline-options-form');
            this.$startDateInput = this.$timelineForm.find('#timeline-startdate-input');
            this.$endDateInput = this.$timelineForm.find('#timeline-enddate-input');
            this.$timelineSelect = this.$timelineForm.find('#timeline-display-options-select');
            this.$timelineError = this.$timelineForm.find('#roadmap-timeline-error');
            this.newTimeline = new Roadmap.Timeline();
        },

        _clearTimelineErrors: function () {
            this.$timelineError.empty();
        },

        _showTimelineErrors: function () {
            var me = this;
            _.each(me.newTimeline.validationError, function (error) {
                me.$timelineError.append(error.message);
            });
        },

        _applyNewTimeline: function () {
            var timeline = this.model.get('timeline');
            var mStartDate = Confluence.Roadmap.DateUtilities.parseDate(this.$startDateInput.val());
            var mEndDate = Confluence.Roadmap.DateUtilities.parseDate(this.$endDateInput.val());

            timeline.set({
                startDate: mStartDate.toDate(),
                endDate: mEndDate.toDate()
            });
            this._showTimeLineFormat();
        },

        _showTimeLineFormat: function () {
            var timeline = this.model.get('timeline');
            this.$startDateInput.val(Confluence.Roadmap.DateUtilities.getDateStringFromDate(timeline.get('startDate'), Roadmap.SHORT_DATE_FORMAT));
            this.$endDateInput.val(Confluence.Roadmap.DateUtilities.getDateStringFromDate(timeline.get('endDate'), Roadmap.SHORT_DATE_FORMAT));
        },

        _validate: function () {
            this._clearTimelineErrors();
            if (this.newTimeline.isValid()) {
                this._applyNewTimeline();
            } else {
                this._showTimelineErrors();
            }
        },

        _setupTimelineOptionsForm: function () {
            var timeline = this.model.get('timeline');

            var startDateString = Confluence.Roadmap.DateUtilities.getDateStringFromDate(timeline.get('startDate'), Roadmap.SHORT_DATE_FORMAT),
                endDateString = Confluence.Roadmap.DateUtilities.getDateStringFromDate(timeline.get('endDate'), Roadmap.SHORT_DATE_FORMAT);

            this.$startDateInput.val(startDateString);
            this.$endDateInput.val(endDateString);
            this.newTimeline.set({startDateString: startDateString, endDateString: endDateString});
            this.$timelineSelect.val(timeline.get('displayOption'));

            //  Add AUI date picker for date fields
            var opsDatePicker = {
                overrideBrowserDefault: true,
                firstDay: 1 // Monday is first day of week.
            };
            this.$startDateInput.datePicker(opsDatePicker);
            this.$endDateInput.datePicker(opsDatePicker);

            Confluence.Roadmap.FieldUtilities.fixDatePickerFields(this.$timelineForm);

            var me = this;
            this.$startDateInput.on('change', function () {
                me.newTimeline.set({startDateString: me.$startDateInput.val()});
                me._validate();
            });

            this.$endDateInput.on('change', function () {
                me.newTimeline.set({endDateString: me.$endDateInput.val()});
                me._validate();

            });
        }
    });
})(AJS.$, window._);

}catch(e){WRMCB(e)};