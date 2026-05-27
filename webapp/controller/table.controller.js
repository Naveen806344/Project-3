sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, JSONModel, MessageToast,MessageBox) {
    "use strict";

    return Controller.extend("com.project2.zproject2.controller.table", {

        onInit: function () {
            // Sample data
            var oData = {
                data: [
                    { name: "Naveen", age: 23, city: "Hyderabad" },
                    { name: "Ravi", age: 25, city: "Chennai" },
                    { name: "Kiran", age: 22, city: "Bangalore" },
                    { name: "Ajay", age: 24, city: "Delhi" },
                    { name: "Suresh", age: 26, city: "Mumbai" }
                ]
            };

            // Create model
            var oModel = new JSONModel(oData);

            // Set model to view
            this.getView().setModel(oModel);

        },
        /*        onRowSelect: function (oEvent) {
            var iIndex = oEvent.getParameter("rowIndex");
            var oTable = this.byId("idTable");
            var oContext = oTable.getContextByIndex(iIndex);
            var oData = oContext.getObject();
        
            console.log("Selected Row Index:", iIndex);
            console.log("Selected Row Data:", oData);
        
            MessageToast.show("Selected: " + oData.name);
        } */
        onRowSelect: function () {
            var oTable = this.byId("idTable");
            var aIndices = oTable.getSelectedIndices();

            console.log("Selected Indices:", aIndices);

            var aSelectedData = [];

            for (var i = 0; i < aIndices.length; i++) {
                var oContext = oTable.getContextByIndex(aIndices[i]);
                if (oContext) {
                    aSelectedData.push(oContext.getObject());
                }
            }
            console.log("Selected Row Data:", aSelectedData);
        },
        onColumnResize: function (oEvent) {
            var oColumn = oEvent.getParameter("column");
            var iWidth = oEvent.getParameter("width");
            var sColumnName = oColumn.getLabel().getText();
MessageToast.show(`Column ${sColumnName} resized to ${iWidth}`);
        },
        onColumnMove: function (oEvent) {
            var oColumn = oEvent.getParameter("column");
            var iNewPos = oEvent.getParameter("newPos");

            var sColumnName = oColumn.getLabel().getText();

            MessageToast.show("Moved " + sColumnName + " to position " + iNewPos);
        },

        onSort: function (oEvent) {
    var oColumn = oEvent.getParameter("column");
    var sOrder = oEvent.getParameter("sortOrder");

    var sColumnName = oColumn.getLabel().getText();

    MessageToast.show("Sorted " + sColumnName + " (" + sOrder + ")");
},
onFilter: function (nirmala) {
    var oColumn = nirmala.getParameter("column");
    var sValue = nirmala.getParameter("value");

    var sColumnName = oColumn.getLabel().getText();

    MessageToast.show("Filtering " + sColumnName + " by " + sValue);
},

onAdd: function () {
    MessageToast.show("Add clicked");
},

onDelete: function () {
    MessageToast.show("Delete clicked");
},

onDelete: function () {
    var oTable = this.byId("idTable");
    var aSelectedIndices = oTable.getSelectedIndices();
    var oModel = this.getView().getModel();
    var aData = oModel.getProperty("/data");

    if (aSelectedIndices.length === 0) {
        MessageToast.show("Please select at least one row");
        return;
    }

    aSelectedIndices.sort(function (a, b) {
        return b - a;
    });

    for (var i = 0; i < aSelectedIndices.length; i++) {
        aData.splice(aSelectedIndices[i], 1);
    }

    oModel.setProperty("/data", aData);
    oTable.clearSelection();

    MessageToast.show("Selected rows deleted");
},

onAdd: function () {
    var oModel = this.getView().getModel();
    var aData = oModel.getProperty("/data");

    var oNewRow = {
        name: "New Employee",
        age: 30,
        city: "Pune"
    };

    aData.push(oNewRow);
    oModel.setProperty("/data", aData);

    MessageToast.show("New row added");
},

onAdd: function () {
    var sName = this.byId("idName").getValue();
    var sAge = this.byId("idAge").getValue();
    var sCity = this.byId("idCity").getValue();

    if (!sName || !sAge || !sCity) {
        MessageToast.show("Please fill all fields");
        return;
    }

    var oModel = this.getView().getModel();
    var aData = oModel.getProperty("/data");

    aData.push({
        name: sName,
        age: parseInt(sAge, 10),
        city: sCity
    });

    oModel.setProperty("/data", aData);

    this.byId("idName").setValue("");
    this.byId("idAge").setValue("");
    this.byId("idCity").setValue("");

    MessageToast.show("Row added");
},
onTestMessageBox: function () {
    MessageBox.confirm("Are you sure?", {
        onClose: function (sAction) {
            if (sAction === MessageBox.Action.OK) {
                sap.m.MessageToast.show("You pressed OK");
            } else {
                sap.m.MessageToast.show("You pressed Cancel");
            }
        }
    });
},
onCellClick: function (oEvent) {
    var iRowIndex = oEvent.getParameter("rowIndex");
    var iColumnIndex = oEvent.getParameter("columnIndex");

    MessageToast.show("Cell clicked - Row: " + iRowIndex + ", Column: " + iColumnIndex);
},
onFirstVisibleRowChanged: function (oEvent) {
    var iFirstRow = oEvent.getParameter("firstVisibleRow");
    MessageToast.show("First visible row: " + iFirstRow);
},

onBusyStateChanged: function (oEvent) {
    var bBusy = oEvent.getParameter("busy");
    MessageToast.show("Busy state: " + bBusy);
}
    });
});