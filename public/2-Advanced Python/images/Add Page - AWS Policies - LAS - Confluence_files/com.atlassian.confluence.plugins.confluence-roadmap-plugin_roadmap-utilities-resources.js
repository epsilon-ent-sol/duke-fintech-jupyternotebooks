WRMCB=function(e){var c=console;if(c&&c.log&&c.error){c.log('Error running batched script.');c.error(e);}}
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-roadmap-plugin:roadmap-utilities-resources', location = 'utils/roadmap-helper.js' */
(function ($, _) {
    var RM = Confluence.Roadmap = Confluence.Roadmap || {};

    RM.Helper = {
        getPosXOnMonthTimeline: function (timeline, date) {
            var mStartDateTimeline = moment(timeline.startDate).startOf('month');
            var mDateToBeginRender = moment(date).startOf('month');

            var months = RM.DateUtilities.getNumberOfMonths(mStartDateTimeline, mDateToBeginRender);
            var posX = months * Roadmap.MONTH_WIDTH; // posX base on month period
            var pixelFromStartMonth = RM.DateUtilities.getMilisecondsFromStartMonth(date) * Roadmap.MONTH_WIDTH / RM.DateUtilities.getMilisecondsInMonth(date);
            return Math.round(posX + pixelFromStartMonth);
        },

        /**
         * Get CSS left position for a bar by start date of timeline and start date of the bar.
         *
         * @param {Object} timeline
         * @param {Date} timeline.startDate - start date of timeline
         * @param {Date} timeline.endDate - end date of timeline
         * @param {string} timeline.displayOption - WEEK or MONTH
         *
         * @param {Array} timeline.displayTimelineColumns
         * @param {Date} startDate - start date object of a bar
         * @returns {number} CSS left position, is negative number if timeline start day is after given bar start day.
         */
        getPosXOnWeekTimeline: function (timeline, startDate) {
            var mStartDateTimelineStartFromMonday = moment(timeline.startDate).startOf('isoWeek');
            var weeks = moment(startDate).diff(mStartDateTimelineStartFromMonday, 'weeks', true);
            var posX = weeks * Roadmap.WEEK_WIDTH;
            return Math.round(posX);
        },

        getWidthTimeline: function (timeline, bar) {
            var barWidth = bar.duration;
            if (timeline.displayOption === Roadmap.TIMELINE_DISPLAY_OPTION.MONTH) {
                barWidth *= Roadmap.MONTH_WIDTH;
            } else {
                barWidth *= Roadmap.WEEK_WIDTH;
            }

            return barWidth < Roadmap.EXTRA_SPACE_AROUND
                ? 0
                : Math.round(barWidth - Roadmap.EXTRA_SPACE_AROUND);
        },

        getMonthStartDateByPosition: function (timeline, positionX) {
            var months = Math.floor(positionX / Roadmap.MONTH_WIDTH);
            var mTimelineStartDate = moment(timeline.startDate).startOf('month');
            var date = mTimelineStartDate.add(months, 'months').toDate(); //add month

            var daysWidth = Math.abs(positionX) % Roadmap.MONTH_WIDTH;
            if (daysWidth !== 0 && months < 0) {
                daysWidth = Roadmap.MONTH_WIDTH - daysWidth;
            }

            var numberOfMilisecondFromMonth = RM.DateUtilities.getMilisecondsInMonth(date) * daysWidth / Roadmap.MONTH_WIDTH;
            return new Date(date.getTime() + numberOfMilisecondFromMonth);
        },

        getWeekStartDateByPosition: function (timeline, positionX) {
            var mStartDateTimeline = moment(timeline.startDate).startOf('isoWeek');

            var numberOfWeeks = positionX / Roadmap.WEEK_WIDTH;
            var milliSeconds = numberOfWeeks * RM.DateUtilities.MILLISECONDS_A_WEEK;

            return new Date(mStartDateTimeline.valueOf() + milliSeconds);
        },

        guid: function () {
            return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
        }
    };

    RM.ColorHelper = {
        resetColorCounts: function () {
            _.each(Roadmap.COLORS, function (color) {
                color.count = 0;
            });
        },

        findColor: function (color) {
            return _.find(Roadmap.COLORS, function (roadmapColor) {
                return roadmapColor.lane === color.lane;
            });
        },

        adjustColorCount: function (color, adjustAmount) {
            var roadmapColor = RM.ColorHelper.findColor(color);
            if (roadmapColor) {
                roadmapColor.count = roadmapColor.count + adjustAmount;
            }
        },

        getColor: function () {
            return _.min(Roadmap.COLORS, function (color) {
                return color.count;
            });
        }
    };
}(AJS.$, window._));

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-roadmap-plugin:roadmap-utilities-resources', location = 'utils/roadmap-utilities.js' */
(function ($, _) {
    var RM = Confluence.Roadmap = Confluence.Roadmap || {};

    RM.DateUtilities = {
        //1000 * 60 * 60 * 24
        MILLISECONDS_A_DAY: 86400000,

        //1000 * 60 * 60 * 24 * 7
        MILLISECONDS_A_WEEK: 604800000,

        /**
         * Try to parse a string to a date. If can not parse, return null.
         * @param strDate
         * @return {Moment}
         */
        parseDate: function (strDate) {
            var date = moment(strDate, Roadmap.SHORT_DATE_FORMAT, true);
            if (date.isValid()) {
                return date;
            }

            date = moment(strDate, Roadmap.TWO_YY_SHORT_DATE_FORMAT, true);

            return date.isValid() ? date : null;
        },

        /**
         * Get date string from date
         *
         * @param {date} date value
         */
        getDateStringFromDate: function (date, dateFormat) {
            if (dateFormat) {
                return moment(date).format(dateFormat);
            }

            return moment(date).format(Roadmap.DATE_FORMAT);
        },

        /**
         * Get date from date string
         *
         * @param {dateString} date string with Roadmap date format
         * @return -1 if date string is not a date;
         */
        getDateFromDateString: function (dateString, dateFormat) {
            return moment(dateString, dateFormat || Roadmap.DATE_FORMAT).toDate();
        },

        /**
         * Get number of months within a period
         *
         * @param {startDate}
         * @param {endDate}
         * @return number of months within the period
         */
        getNumberOfMonths: function (startTime, endTime) {
            var mStartDate = moment(startTime),
                mEndDate = moment(endTime);

            return mEndDate.diff(mStartDate, 'months');
        },

        getMilisecondsInMonth: function (date) {
            return moment(date).daysInMonth() * RM.DateUtilities.MILLISECONDS_A_DAY;
        },

        getMilisecondsFromStartMonth: function (date) {
            return date.getTime() - moment(date).startOf('month').valueOf();
        },

        /**
         * calculate duration information of a moment date
         *
         * @param {Moment} mDate - moment date
         * @returns {Object} duration information object:
         *                      totalMillisOfMonth: total milliseconds of month get from date.
         *                      millisFromStartMonth: milliseconds from the month's beginning date to date.
         *                      millisRemainingOfMonth: milliseconds from date to the month's ending date.
         *                      durationOfMonth: month's duration from the month's beginning date to date.
         *                      remainingDurationOfMonth: month's duration from date to the month's ending date.
         */
        calculateDurationInformation: function (mDate) {
            var totalMillisOfMonth = RM.DateUtilities.getMilisecondsInMonth(mDate.toDate());
            var millisFromStartMonth = RM.DateUtilities.getMilisecondsFromStartMonth(mDate.toDate());
            var millisRemainingOfMonth = totalMillisOfMonth - millisFromStartMonth;

            return {
                totalMillisOfMonth: totalMillisOfMonth,
                millisFromStartMonth: millisFromStartMonth,
                millisRemainingOfMonth: millisRemainingOfMonth,
                durationOfMonth: millisFromStartMonth / totalMillisOfMonth,
                remainingDurationOfMonth: millisRemainingOfMonth / totalMillisOfMonth
            };
        },

        /**
         * Get week duration by a start date and month duration.
         *
         * @param {Date} startDate - start date native JS object.
         * @param {number} monthDuration - can be a floated number.
         * @returns {number} week duration, can be floated number with 2 decimal digits.
         */
        convertToWeekDuration: function (startDate, monthDuration) {
            var mStartDate = moment(startDate);
            var mEndDate = mStartDate.clone();

            var startDateDurationInformation = RM.DateUtilities.calculateDurationInformation(mStartDate);

            if (monthDuration <= startDateDurationInformation.remainingDurationOfMonth) {
                var millisDuration = monthDuration * startDateDurationInformation.totalMillisOfMonth;
                mEndDate = mEndDate.add(millisDuration, 'ms');
            } else {
                mEndDate = mEndDate.add(startDateDurationInformation.millisRemainingOfMonth, 'ms');
                monthDuration = monthDuration - startDateDurationInformation.remainingDurationOfMonth;
                var monthCount = Math.floor(monthDuration);
                if (monthCount > 0) {
                    mEndDate = mEndDate.add(monthCount, 'months');
                }

                var remainingDuration = monthDuration % 1;
                var totalMillisOfEndMonth = RM.DateUtilities.getMilisecondsInMonth(mEndDate.toDate());
                var remainingMillis = remainingDuration * totalMillisOfEndMonth;
                mEndDate.add(remainingMillis, 'ms');
            }

            return mEndDate.diff(mStartDate, 'weeks', true);
        },

        /**
         * Get month duration by a start date and week duration.
         *
         * @param {Date} startDate - start date native JS object
         * @param {number} weekDuration
         * @returns {number} month duration, can be floated number with 2 decimal digits.
         */
        convertToMonthDuration: function (startDate, weekDuration) {
            var mStartDate = moment(startDate);

            var millisDuration = weekDuration * RM.DateUtilities.MILLISECONDS_A_WEEK;
            var mEndDate = mStartDate.clone().add(millisDuration, 'ms');

            var monthCount = mEndDate.get('year') * 12 + mEndDate.get('month');
            monthCount = monthCount - (mStartDate.get('year') * 12 + mStartDate.get('month'));

            var startDateDurationInformation = RM.DateUtilities.calculateDurationInformation(mStartDate);

            if (monthCount === 0) {
                return millisDuration / startDateDurationInformation.totalMillisOfMonth;
            } else {
                var monthDuration = startDateDurationInformation.remainingDurationOfMonth;

                var endDateDurationInformation = RM.DateUtilities.calculateDurationInformation(mEndDate);
                monthDuration = monthDuration + endDateDurationInformation.durationOfMonth;

                monthDuration = monthDuration + (monthCount - 1);
                return monthDuration;
            }
        }
    };

    RM.FieldUtilities = {
        /**
         * Fix some issues for AUI date picker
         *
         * @param {$container} find date pickers in container
         */
        fixDatePickerFields: function ($container) {
            // fix some issues relate to AUI datepicker by apply datepicker-patch.css
            // fix datepicker doesn't fire change when AUI versions which < 5.4.5
            var $datepickers = $container.find('input[data-aui-dp-uuid]');
            $datepickers.each(function (index, element) {
                var $dp = $(element),
                    uuid = $dp.attr('data-aui-dp-uuid');
                $dp.on('click focus', function () {
                    var $dpPopup = $('[data-aui-dp-popup-uuid=' + uuid + ']');
                    if (AJS.version <= '5.4.5') {
                        var defaultOnSelectHandler = $dpPopup.datepicker('option', 'onSelect');
                        $dpPopup.datepicker('option', 'onSelect', function (dateText, inst) {
                            defaultOnSelectHandler(dateText, inst);
                            $dp.change();
                        });
                    }
                    $dpPopup.parents('.aui-inline-dialog').addClass('datepicker-roadmap-patch');
                });
            });
        }
    };
}(AJS.$, window._));

}catch(e){WRMCB(e)};