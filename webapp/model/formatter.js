sap.ui.define([], function () {
    "use strict";

    return {

        formatSalary: function (iSalary) {
            return "₹ " + iSalary;
        },

        formatStatusState: function (sStatus) {
            if (sStatus === "Active") {
                return "Success";
            }
            return "Error";
        }

    };
});