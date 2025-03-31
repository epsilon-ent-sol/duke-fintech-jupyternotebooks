WRMCB=function(e){var c=console;if(c&&c.log&&c.error){c.log('Error running batched script.');c.error(e);}}
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-parameter-serializer.js' */
define("confluence-macro-browser/macro-parameter-serializer",["jquery"],function(h){function g(c){return c.replace(/\\/g,"\\\\").replace(/=/g,"\\\x3d").replace(/[|]/g,"\\|")}return{serialize:function(c){var d=[],a;for(a in c)d.push(g(a)+"\x3d"+g(c[a]));return d.join("|")},deserialize:function(c){function d(b,c){var a=[],d=[],e;b=b||"";for(var f=0,g=b.length;f<g;f++)e=b[f],"\\"==e?a.push(e+(f+1!=b.length?b[++f]:"")):e==c?(d.push(a.join("")),a=[]):a.push(e);d.push(a.join(""));return d}var a={};h.each(d(c||
"","|"),function(b,c){b=d(c,"\x3d");2===b.length&&b[0]&&(a[b[0].replace(/\\(.)/g,"$1")]=b[1].replace(/\\(.)/g,"$1"))});return a}}});require("confluence/module-exporter").exportModuleAsGlobal("confluence-macro-browser/macro-parameter-serializer","Confluence.MacroParameterSerializer");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-fields.js' */
define("confluence-macro-browser/macro-browser-fields","ajs jquery underscore confluence/legacy confluence/templates confluence/autocomplete-content confluence/api/logger confluence/api/constants confluence/meta confluence/dark-features confluence-create-content-plugin/plugin/user-select2/user-multiselect".split(" "),function(q,e,y,z,n,r,t,u,v,A,w){function x(m,l,p){return function(h,b){if(h.multiple)return m.string(h,b);h=e(n.MacroBrowser.macroParameterSelect());var a=e("select",h);b=b||{};b.setValue=
b.setValue||function(b){var d=!1;a.find("option").each(function(){if(this.value==b)return d=!0,!1});d?delete a.tempValue:(a.append(e("\x3coption/\x3e").attr("value",b).text(b+" ("+"Not found"+")")),a.tempValue=b);try{a.val(b)}catch(f){t.logError(f)}a.change()};h=l(h,a,b);h.updateDependencies=p;h.getData=function(c,d){if(c.title&&c.spaceKey||c.pageId){var f=a.tempValue||a.val();b.fileTypes&&(c.fileTypes=b.fileTypes);e.getJSON(u.CONTEXT_PATH+"/json/attachmentsearch.action",
c,function(c){if(!c.error){e("option",a).remove();if((c=c.attachments)&&c.length){for(var g=0,k=c.length;g<k;g++)a.append(e("\x3coption/\x3e").attr("value",c[g].name).text(c[g].name));f=f||a.tempValue;b.setValue(f||c[0].name)}else a.append(e("\x3coption/\x3e").attr("value","").html("No appropriate attachments")),a.tempValue&&b.setValue(a.tempValue);a.attr("style","");d&&d()}})}else t.log("Not enough parameters to send attachmentsearch request")};return h}}return function(m){var l=
function(b,a,c){c=c||{};var d=c.setValue||function(b){a.val(b)},e=c.getValue||function(){return a.val()};a.change(c.onchange||m.paramChanged);return{paramDiv:b,input:a,setValue:d,getValue:e}},p=function(b,a,c){if(a&&a.length)for(var d=0,e=a.length;d<e;d++)m.fields[a[d]]&&m.fields[a[d]].dependencyUpdated(b,c)},h={updateDependencies:p,username:function(b,a){function c(a){return{id:a,text:"Former user",imgSrc:d}}a=a||{};var d=u.CONTEXT_PATH+"/images/icons/profilepics/default.png",f=b.multiple?"autocomplete-multiuser":
"autocomplete-singleuser",k=e(n.MacroBrowser.macroParameter()),g=e("input[type\x3d'text']",k);g.addClass(f).attr("data-none-message","Not found");b.required&&g.keyup(m.processRequiredParameters);b.multiple?(w(k,!0),a.setValue=function(a){g.val(a);a=a.split(",");for(var b=[],k=[],f=0,h=a.length;f<h;f++)b.push(function(a){return e.getJSON(u.CONTEXT_PATH+"/rest/api/user?accountId\x3d"+a).done(function(b){b&&b.accountId?k.push({id:b.accountId,text:b.displayName,
imgSrc:b.profilePicture.path||d}):k.push(c(a))}).fail(function(b){t.logError("Cannot parse user data for macro browser field with: "+b);k.push(c(a))})}(a[f]));e.when.apply(e,y.map(b,function(a){var b=e.Deferred();a.always(function(){b.resolve()});return b.promise()})).done(function(){k.length&&g.auiSelect2("data",k)})}):(w(k,!1),a.setValue=function(a){g.val(a);e.getJSON(u.CONTEXT_PATH+"/rest/api/user?accountId\x3d"+a).done(function(b){b&&b.accountId?g.auiSelect2("data",{id:b.accountId,text:b.displayName,
imgSrc:b.profilePicture.path||d}):g.auiSelect2("data",c(a))}).fail(function(b){t.logError("Cannot parse user data for macro browser field with: "+b);g.auiSelect2("data",c(a))})},g.bind("selected.autocomplete-content",function(d,c){if(a.onselect)a.onselect(c.selection);else p(b.name,a.dependencies,g.val()),"function"===typeof a.onchange&&a.onchange.apply(g)}));return l(k,g,a)},spacekey:function(b,a){if(b.multiple)return h.string(b,a);a=a||{};var c=e(n.MacroBrowser.macroParameter()),d=e("input[type\x3d'text']",
c);d.addClass("autocomplete-space").attr("data-template","{key}").attr("data-none-message","Not found");b.required&&d.keyup(m.processRequiredParameters);d.bind("selected.autocomplete-content",function(c,k){if(a.onselect)a.onselect(k.selection);else a.setValue?a.setValue(k.content.key):(p(b.name,a.dependencies,d.val()),"function"===typeof a.onchange&&a.onchange.apply(d))});r.autocompleteSpace(c);return l(c,d)},attachment:x(h,l,p),full_attachment:x(h,l,p),"confluence-content":function(b,
a){if(b.multiple)return h.string(b,a);a=a||{};b.options=b.options||{};var c=e(n.MacroBrowser.macroParameter()),d=e("input[type\x3d'text']",c).attr("data-none-message","Not found").attr("data-template","");b.required&&d.keyup(m.processRequiredParameters);a.onchange=a.onchange||function(c){c=d.val();p(b.name,a.dependencies,c)};a.setValue=a.setValue||function(b){d.val(b);"function"===typeof a.onchange&&a.onchange.apply(d)};d.bind("selected.autocomplete-content",
function(c,e){c="";"true"==b.options.includeDatePath&&"blogpost"===e.content.type&&(c=e.content.createdDate.date.split("-"),c="/"+c[0]+"/"+c[1]+"/"+c[2].substring(0,2)+"/");var g=e.content.space&&e.content.space.key,f=g&&g!=v.get("space-key");-1!==e.content.title.indexOf(":")&&(f=!0);c=(f?g+":":"")+c+e.content.title;d.val(c);if(a.onselect)a.onselect(e.selection);else a.setValue(c,d)});b.options.spaceKey&&("@self"===b.options.spaceKey.toLowerCase()&&(b.options.spaceKey=v.get("space-key")),d.attr("data-spacekey",
b.options.spaceKey));null!=a.truncateTitle&&d.attr("data-truncate",a.truncateTitle);var f=b.options.type;if("string"===typeof f)if("page"===f)d.addClass("autocomplete-page"),r.autocompletePage(c);else if("blogpost"===f)d.addClass("autocomplete-blogpost"),r.autocompleteBlogpost(c);else{if("attachment"===f||"full_attachment"===f)d.addClass("autocomplete-attachment"),r.autocompleteAttachment(c)}else d.addClass("autocomplete-confluence-content"),r.autocompleteConfluenceContent(c);return l(c,d,a)},string:function(b,
a){var c=e(n.MacroBrowser.macroParameter()),d=e("input",c);b.required&&d.keyup(m.processRequiredParameters);return l(c,d,a)},"boolean":function(b,a){var c=e(n.MacroBrowser.macroParameterBoolean()),d=e("input",c);a=a||{};a.setValue=a.setValue||function(a){(/true/i.test(a)||/true/i.test(b.defaultValue)&&!/false/i.test(a))&&d.prop("checked",!0)};return l(c,d,a)},"enum":function(b,a){if(b.multiple)return h.string(b,a);var c=e(n.MacroBrowser.macroParameterSelect()),d=e("select",c);b.required||b.defaultValue||
d.append(e("\x3coption/\x3e").attr("value",""));var f=function(a,b){b.value&&b.label?a.append(e("\x3coption/\x3e").attr("value",b.value).html(""+b.label)):a.append(e("\x3coption/\x3e").attr("value",b).html(""+b))};e(b.enumValues).each(function(){if(this.items){var a=e("\x3coptgroup /\x3e").attr("label",this.label);d.append(a);this.items.forEach(function(b){f(a,b)})}else f(d,this)});a&&a.auiSelect&&d.auiSelect2(a.auiSelect);return l(c,d,a)},_hidden:function(b,a){b=e(n.MacroBrowser.macroParameterHidden()).hide();
var c=e("input",b);return l(b,c,a)}};return{Field:l,ParameterFields:h}}});require("confluence/module-exporter").safeRequire("confluence-macro-browser/macro-browser-fields");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-smartfields.js' */
define("confluence-macro-browser/macro-browser-smartfields",["ajs","confluence/macro-js-overrides"],function(c,g){return function(h,f){var d=function(a){this.fileTypes=a};d.prototype.beforeParamsSet=function(a,b){a.page||a.date||a.space||("page"==c.params.contentType||"blogpost"==c.params.contentType?a.page=c.Editor.getCurrentTitle():"comment"==c.params.contentType&&(a.page=c.params.pageTitle));a.date&&(b=a.date.split("/"),a.page=["",b[2],b[0],b[1],a.page].join("/"));a.space&&(a.page=a.space+":"+
a.page);return a};d.prototype.beforeParamsRetrieved=function(a){if(a.page){var b=a.page.split(":");1<b.length&&(a.space=b[0],a.page=b[1]);b=a.page.split("/");1<b.length&&(a.date=[b[2],b[3],b[1]].join("/"),a.page=b[4]);(("page"==c.params.contentType||"blogpost"==c.params.contentType)&&a.page==c.Editor.getCurrentTitle()||"comment"==c.params.contentType&&a.page==c.params.pageTitle)&&delete a.page}return a};d.prototype.fields={attachment:function(a){a=f.attachment(a,{fileTypes:this.fileTypes});a.dependencyUpdated=
function(a,e){c.debug("attachment:dependencyUpdated called: "+a+", "+e);a=d.prototype.fields._parsePageLink(e);this.getData(a)};return a},full_attachment:function(a){a=f.full_attachment(a,{fileTypes:this.fileTypes});a.dependencyUpdated=function(a,e){c.debug("attachment:dependencyUpdated called: "+a+", "+e);a=d.prototype.fields._parsePageLink(e);this.getData(a)};return a},"confluence-content":function(a){return f["confluence-content"](a,{dependencies:["name"]})},_parsePageLink:function(a){var b={};
a=a.split(":",2);b.spaceKey=2===a.length&&a[0]||c.Meta.get("space-key");b.title=a[a.length-1];0===b.title.indexOf("/")&&(b.postingDay=b.title.substr(1,10),b.title=b.title.substr(12));b.title===c.Editor.getCurrentTitle()&&(b.title="");b.title||(b.pageId=c.Meta.get("content-id"));return b}};h.activateSmartFieldsAttachmentsOnPage=function(a,b){g.put(a,new d(b))}}});require("confluence/module-exporter").safeRequire("confluence-macro-browser/macro-browser-smartfields");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-utils.js' */
define("confluence-macro-browser/macro-browser-utils",["jquery"],function(a){return{makeDefaultKey:function(){return a.makeArray(arguments).join(".")}}});require("confluence/module-exporter").safeRequire("confluence-macro-browser/macro-browser-utils");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-cql.js' */
define("confluence-macro-browser/macro-browser-cql",["ajs","underscore","confluence/templates","confluence-ui-components/js/cql/cql-component","jquery"],function(k,h,m,n,d){function e(b){var a=b.param;return d.extend({},b,a.options,{defaultValue:a.defaultValue||a.options.defaultValue})}function p(b){b=e(b);return n.build(b)}function l(b){return d(m.MacroBrowser.CQL.sections({hasRenderParameters:0<b.renderParams.length}))}return{build:function(b){var a=l(b),f=b.container;f.append(a);f.bind("cql-field-adding",
function(b,c){c.element.addClass("macro-param-div");c.element.find(".cql-field-input").addClass("macro-param-input")});f.addClass("loading");a.filter(".cql-render-heading").find("button").click(function(){var b=d(this),c=b.closest(".cql-render-heading").next(),a=c.is(":visible");a?c.slideUp(300):(c.removeClass("hidden").show(),c=d(".cql-render-heading").position().top,d(".macro-input-fields").animate({scrollTop:c},300));a=a?"More options":"Hide options";
b.text(a)});var g=p({param:b.cqlParam,value:b.cqlValue,container:a.filter(".cql-filter-fields")});f.data("cqlComponent",g);var e=d.Deferred();g.loading.done(function(){var a=b.cqlParam.options.requiredFields;if(a){var c=a.split(",");h.each(g.fieldRegistry||g.fieldArrays,function(a){var d=!1;h.each(a,function(a){!d&&h.contains(c,a.fieldName)&&(b.flagRequiredParam(a.element),d=!0,a.onChange(b.paramChanged))})})}f.removeClass("loading");e.resolve()});return{elements:a,loading:e}},_makeCqlComponentOptions:e,
_renderCqlSections:l}});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'soy/macro-browser-cql.soy' */
// This file was automatically generated from macro-browser-cql.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.Templates.MacroBrowser.CQL.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.Templates == 'undefined') { Confluence.Templates = {}; }
if (typeof Confluence.Templates.MacroBrowser == 'undefined') { Confluence.Templates.MacroBrowser = {}; }
if (typeof Confluence.Templates.MacroBrowser.CQL == 'undefined') { Confluence.Templates.MacroBrowser.CQL = {}; }


Confluence.Templates.MacroBrowser.CQL.sections = function(opt_data, opt_ignored) {
  return '<div class="cql-filter-fields"></div>' + ((opt_data.hasRenderParameters) ? '<div class="cql-render-heading cql-options-link">' + aui.buttons.button({type: 'link', text: 'More options', extraAttributes: {type: 'button'}}) + '</div><div class="cql-render-fields hidden"></div>' : '');
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.CQL.sections.soyTemplateName = 'Confluence.Templates.MacroBrowser.CQL.sections';
}

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-editor.js' */
define("confluence-macro-browser/macro-browser-editor","window ajs jquery confluence/templates confluence-macro-browser/macro-browser-cql confluence/macro-js-overrides underscore".split(" "),function(u,q,e,t,y,v,w){return function(c){function r(g){var a=e("#macro-insert-container").find(".macro-name").val(),b,h={},d=g.formDetails,f;f={};for(var n=0,p=g.formDetails.parameters.length;n<p;n++){var l=g.formDetails.parameters[n],k;if(l.type&&"cql"===l.type.name)k=e(".macro-input-fields form").data("cqlComponent").getValue();
else{k=e("#macro-param-"+l.name);var m=k.val();"checkbox"==k.attr("type")&&(m=""+k.prop("checked"));k=m}k&&(l.shared&&(h[l.name]=k),l.hidden||!l.defaultValue||l.defaultValue!=k)&&(f[l.name]=k)}f[""]&&(b=f[""]);e.extend(f,c.unknownParams);c.isInFabricEditor()&&d.body&&"PLAIN_TEXT"===d.body.bodyType&&(f.__bodyContent=c.getMacroBody());d=f;(f=v.getFunction(a,"beforeParamsRetrieved"))&&(d=f(d,g,h));f=d;return{name:a,bodyHtml:c.getMacroBody(),params:f,schemaVersion:g.formDetails.schemaVersion?g.formDetails.schemaVersion:
"",defaultParameterValue:b}}function z(g,a){var b=e(t.MacroBrowser.macroBody());a=a?a.body:c.settings.selectedText;e("textarea",b).val(a||"");g.label&&e("label",b).text(g.label);g.description&&b.append(t.MacroBrowser.macroParameterDesc({description:g.description}));g.hidden&&b.hide();return b}function A(g,a,b){var h,d=a.type.name;if(b){var f=b.fields&&b.fields[d];f&&"function"!==typeof f&&(f=f[a.name]);"function"===typeof f&&(h=f.call(b,a))}h||(d in c.ParameterFields&&"function"===typeof c.ParameterFields[d]||
(d="string"),h=c.ParameterFields[d](a));c.fields[a.name]=h;b=h.paramDiv;d=h.input;h="macro-param-"+a.name;b.attr("id","macro-param-div-"+a.name);d.addClass("macro-param-input").attr("id",h);a.hidden&&b.hide();d=g.pluginKey;a.displayName==c.Utils.makeDefaultKey(d,g.macroName,"param",a.name,"label")&&(a.displayName=a.name);a.description==c.Utils.makeDefaultKey(d,g.macroName,"param",a.name,"desc")&&(a.description="");e("label",b).attr("for",h).text(a.displayName);a.required&&x(b);a.description&&b.append(t.MacroBrowser.macroParameterDesc({description:a.description}));
return b}function x(c){var a=c.find("label"),b=e("\x3cspan /\x3e").addClass("require-asterisk").text("*");a.append(b);c.attr("aria-required",!0);c.addClass("required")}return{loadMacroInBrowser:function(g,a){if(g&&g.formDetails){var b;b=g.formDetails;var h=b.macroName,d=v.get(h),f=c.settings.selectedMacro,n=(a=u.tinymce)&&a.confluence&&a.confluence.macrobrowser&&a.confluence.macrobrowser.editedMacroDiv;if(d&&"function"===typeof d.opener)c.close(),d.opener({name:h});else{a=b.parameters;var p=w.find(a,
function(a){return"cql"===a.type.name});d&&"function"===typeof d.parameters&&(a=d.parameters(a));e("#save-warning-span").addClass("hidden");e("#macro-insert-container .macro-name").val(h);var l=e("#macro-insert-container .macro-input-fields form");l.empty();var k=g.extendedDescription||g.description;"chart contributors-summary gallery google-drive-docs google-drive-sheets google-drive-slides index viewppt viewxls viewdoc recently-updated-dashboard related-labels spaces span userlister".split(" ").includes(h)&&
(k=k+"\x3cdiv id\x3d'macro-deprecation-desc'\x3e⚠️ "+"This macro has been deprecated. \u003ca href=\"https://support.atlassian.com/confluence-cloud/docs/learn-which-macros-are-being-removed/\"\u003eFind out more about this change\u003c/a\u003e"+"\x3c/div\x3e");!b.documentationLink||d&&d.hideHelpLink||c.UI.setHelpLink(c.dialog,{href:b.documentationLink});k&&(k=e(t.MacroBrowser.macroDescription({descriptionHtml:k,showDescriptionHelp:d&&d.showDescriptionHelp,descriptionHelpLink:b.documentationLink})),l.append(k));e("#macro-insert-container").data("macro-detail",b);c.isInFabricEditor()&&b.body&&"PLAIN_TEXT"===b.body.bodyType?(e("#macro-insert-container #macro-preview-container").hide(),
e("#macro-insert-container #macro-body-editor-container").show(),b=f&&f.params&&"string"===typeof f.params.__bodyContent?f.params.__bodyContent:"",e("#macro-insert-container #macro-body-editor-container textarea").val(b)):(e("#macro-insert-container #macro-preview-container").show(),e("#macro-insert-container #macro-body-editor-container").hide(),b.body&&"NONE"!=b.body.bodyType&&n&&e(n).hasClass("editor-inline-macro")&&(n=g.pluginKey,b.body.label==c.Utils.makeDefaultKey(n,h,"body","label")&&(b.body.label=
""),b.body.description==c.Utils.makeDefaultKey(n,h,"body","desc")&&(b.body.description=""),(b=z(b.body,c.selectedMacroDefinition))&&l.append(b)));var m=f?e.extend({},f.params):{},r=l;p&&(a=w.without(a,p),p=y.build({cqlParam:p,renderParams:a,cqlValue:m.cql,container:l,flagRequiredParam:x,paramChanged:c.paramChanged}),delete m.cql,r=p.elements.filter(".cql-render-fields"),p.loading.done(function(){c.paramChanged();c.Preview.previewMacro(g,f)}));e(a).each(function(){r.append(A(g,this,d))});d&&"function"===
typeof d.beforeParamsSet&&(m=d.beforeParamsSet(m,!f));e(a).each(function(a,b){a=function(){var a;a=""==b.name?c.selectedMacroDefinition?c.selectedMacroDefinition.defaultParameterValue:b.defaultValue:m[b.name];null!=a?delete m[b.name]:e(b.aliases).each(function(){m[this]&&(a=m[this],delete m[this])});null==a&&(a=b.defaultValue);null!=a&&c.fields[b.name].setValue(a)};if("attachment"===b.type.name){var d=c.fields&&c.fields[b.name]&&c.fields[b.name].getData;d&&d({spaceKey:q.params.spaceKey,pageId:q.params.pageId},
a)}else a()});c.unknownParams=m;e("a",l).click(function(){u.open(this.href,"_blank").focus();return!1});e("#macro-browser-dialog:visible").length||c.showBrowserDialog();a={};e.extend(!0,a,g);a.formDetails||(a.formDetails={});a.formDetails.body||(a.formDetails.body={});c.dialog.activeMetadata=a;c.settings.selectedMacro?a.formDetails.body.content=c.settings.selectedMacro.body:a.formDetails.body.bodyType&&"plain_text"===a.formDetails.body.bodyType.toLowerCase()?a.formDetails.body.content=c.settings.selectedText:
a.formDetails.body.content=c.settings.selectedHtml}}else alert("Could not load unknown macro in the macro browser.")},getMacroParametersFromForm:function(c){return r(c).params},getMacroDefinitionFromForm:r,processRequiredParameters:function(){if(e(".macro-input-fields form").is(".loading"))return q.log("Form still loading - cannot processRequiredParameters"),!1;var c=0===e("#macro-insert-container .macro-param-div.required .macro-param-input").not(".select2-container").filter(function(){var a=e(this).val();
return null===a||""===a}).length,a=c?"":"disabled",b=a?"addClass":"removeClass";e("#macro-browser-dialog button.ok").prop("disabled",a);e("#macro-browser-dialog .macro-preview-header .refresh-link").prop("disabled",a)[b]("disabled");return c}}}});require("confluence/module-exporter").safeRequire("confluence-macro-browser/macro-browser-editor");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-preview.js' */
define("confluence-macro-browser/macro-browser-preview",["jquery","ajs","confluence/macro-js-overrides","confluence/get-content-id"],function(e,f,k,n){return function(d){function g(){return e("#macro-insert-container .macro-preview")}function p(){var b=f.params.staticResourceUrlPrefix+"/blank.html";g().html('\x3ciframe src\x3d"'+b+'" frameborder\x3d"0" name\x3d"macro-browser-preview-frame" id\x3d"macro-preview-iframe"\x3e\x3c/iframe\x3e')}function l(){g().html("")}function q(b,c){var a=g().find("iframe")[0],
d=k.getFunction(b.macroName,"updateMacroPreviewIframe");d&&d(b,a,c)||(a=a.contentDocument||a.contentWindow.document,f&&f.DarkFeatures&&f.DarkFeatures.isEnabled("confluence_sanitize_macro_preview_xss")&&"gadget"!==b.macroName?(b=(new DOMParser).parseFromString(c,"text/html"),b.body.innerHTML=DOMPurify.sanitize(b.body.innerHTML,{USE_PROFILES:{html:!0}}),a.write(b.documentElement.innerHTML)):a.write(c),a.close(),e(a).ready(function(){f.trigger("macro-browser.preview-ready")}),e("div.error span.error",
a).length&&f.logError("Error rendering macro definition : "))}function h(b){b?(d.UI.showPreviewSpinner(!0),m.disable()):(d.UI.showPreviewSpinner(!1),m.enable())}var m={disable:function(){e("#macro-browser-preview-link").attr("disabled",!0).addClass("disabled")},enable:function(){e("#macro-browser-preview-link").removeAttr("disabled").removeClass("disabled")}};return{previewMacro:function(b,c){l();if(!d.Editor.processRequiredParameters())return f.log("previewMacro: missing required params"),!1;"object"!==
typeof c&&(c=d.Editor.getMacroDefinitionFromForm(b));var a=c.params,e=k.getFunction(b.macroName,"updateMacroParametersForPreview");e&&(a=e(a));a[""]&&delete a[""];c={contentId:n(),macroName:b.macroName,params:a,body:d.getMacroBody(),defaultParameterValue:c.defaultParameterValue,successCallback:function(a){q(b,a);setTimeout(function(){h(!1)},1E3)},errorCallback:function(a){f.logError(a);h(!1)}};p();h(!0);d.Rest.fetchMacroPreviewData(c)},removePreviewContainer:l}}});require("confluence/module-exporter").safeRequire("confluence-macro-browser/macro-browser-preview");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-model.js' */
define("confluence-macro-browser/macro-browser-model",["underscore"],function(h){return function(b){function e(a){a.title==b.Utils.makeDefaultKey(a.pluginKey,a.macroName,"label")&&(a.title=a.macroName.charAt(0).toUpperCase()+a.macroName.substring(1).replace(/-/g," "));a.description==b.Utils.makeDefaultKey(a.pluginKey,a.macroName,"desc")&&(a.description="");a.id="macro-"+(a.alternateId||a.macroName);var c=[a.macroName,a.title].concat(a.aliases||[]);a.keywordsNoDesc=c.join(",");var f=a.description&&
a.description.replace(/,/g," ")||"";c.push(f);a.keywords=c.join(",");return a}function g(a,c){if(c.aliases)for(var b=0,d=c.aliases.length;b<d;b++)c.aliases[b]=c.aliases[b].toLowerCase(),a[c.aliases[b]]=c.macroName.toLowerCase()}return{loadMacros:function(a){if(a){b.metadataList=[];b.aliasMap={};for(var c=0,f=a.length;c<f;c++){var d=a[c],d=e(d);g(b.aliasMap,d);b.metadataList.push(d)}b.metadataList.sort(function(a,b){return a.title.toLowerCase()>b.title.toLowerCase()?1:-1})}else console.log("AJS.MacroBrowser.loadModel - no macro data, aborting")},
addMacro:function(a){if(a){var c=e(a);g(b.aliasMap,c);(a=h.find(b.metadataList,function(a){return a.macroName===c.macroName}))?(a=b.metadataList.indexOf(a),b.metadataList[a]=c):b.metadataList.push(c);b.metadataList.sort(function(a,b){return a.title.toLowerCase()>b.title.toLowerCase()?1:-1})}else console.log("AJS.MacroBrowser.addModel - no macro data, aborting")},transformMetaDataDefault:e}}});require("confluence/module-exporter").safeRequire("confluence-macro-browser/macro-browser-model");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-rest.js' */
define("confluence-macro-browser/macro-browser-rest",["jquery","ajs","wrm","confluence/api/constants"],function(c,d,g,e){function b(a){d.logError(a)}return{loadMacroMetadata:function(a){a.data=a.data||{};a.data.t="12";a.data.spaceKey=d.Meta.get("space-key");return c.ajax({type:"GET",timeout:a.timeout||3E4,dataType:"json",url:(a.context||e.CONTEXT_PATH)+"/plugins/macrobrowser/browse-macros.action",data:a.data,headers:a.forceUpdateCache?{"Cache-Control":"no-cache"}:{},success:a.successCallback,error:a.errorCallback||
b}).promise()},fetchMacroMetadataDetails:function(a){var f={id:a.id,spaceKey:d.Meta.get("space-key")};a.alternateId&&(f.alternateId=a.alternateId);c.ajax({type:"GET",dataType:"json",url:(a.context||e.CONTEXT_PATH)+"/plugins/macrobrowser/browse-macros-details.action",data:f,success:a.successCallback,error:a.errorCallback||b})},fetchMacroPreviewData:function(a){if(!a.contentId||!a.macroName)return(a.errorCallback||b)("invalid parameters");c.ajax({type:"POST",contentType:"application/json; charset\x3dutf-8",
url:(a.context||e.CONTEXT_PATH)+"/rest/tinymce/1/macro/preview",data:JSON.stringify({contentId:a.contentId,macro:{name:a.macroName,body:a.body,params:a.params,defaultParameterValue:a.defaultParameterValue}}),dataType:"html",success:a.successCallback,error:a.errorCallback||b})}}});require("confluence/module-exporter").safeRequire("confluence-macro-browser/macro-browser-rest");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-UI.js' */
define("confluence-macro-browser/macro-browser-UI","jquery ajs confluence/templates confluence/api/constants confluence/dom-filter-field confluence/meta confluence/dialog".split(" "),function(d,e,k,r,t,u,v){return function(l){function p(a){return d(k.MacroBrowser.macroSummaryList({category:a}))}function n(a,c){var b=d(k.MacroBrowser.macroSummaryItem());if(a.icon){var g=(a.icon.relative?e.params.staticResourceUrlPrefix:"")+a.icon.location;!a.icon.relative&&d.browser.msie&&!window.location.href.indexOf("https")&&
g.indexOf("https")?b.prepend("\x3cspan class\x3d'macro-icon-holder icon-"+a.macroName+"'\x3e\x3c/span\x3e"):b.prepend("\x3cimg src\x3d'"+g+"' alt\x3d'icon' width\x3d'"+a.icon.width+"' height\x3d'"+a.icon.height+"' title\x3d'"+a.title+"'/\x3e")}else b.prepend("\x3cspan class\x3d'macro-icon-holder icon-"+a.macroName+"'\x3e\x3c/span\x3e");d(".macro-title",b).text(a.title);d(".macro-desc",b).prepend(a.description);"gadget"==a.macroName&&(g=a.gadgetUrl)&&(g.match("^https?://.*")||(g=r.CONTEXT_PATH+"/"+
g),d(".macro-title",b).after(k.MacroBrowser.gadgetLink({url:g})));b.click(function(b){c(b,a)});return b}function w(a,c){for(var b={all:p("all")},d=0,e=a.length;d<e;d++){var f=a[d];if(f.hidden)if(l.isHiddenMacroShown(f))f.categories.push("hidden-macros");else continue;b.all.append(n(f,c).attr("id",f.id));for(var h=0,x=f.categories.length;h<x;h++){var m=f.categories[h];b[m]=b[m]||p(m);b[m].append(n(f,c).attr("id",m+"-"+f.id))}}return b}function q(a,c){c=c?k.Dialog.helpLink(c):k.MacroBrowser.helpLink();
a.getPage(a.curpage).header.append(c)}return{createDialog:function(a){var c=w(a.macros,a.onClickMacroSummary),b=v.component({width:a.width||865,height:a.height||530,id:"macro-browser-dialog",onSubmit:a.onSubmit,onCancel:a.onCancel});b.popup.element.on("keydown",".aui-button",function(a){a.stopPropagation()});b.getPage(0).element.attr("id","select-macro-page");b.addHeader(a.title);b.addPanel("All",c.all,"all","category-button-all").getPanel(0).setPadding(0);for(var g=
0,n=a.categories.length;g<n;g++){var f=a.categories[g];b.addPanel(f.displayName,c[f.name]||p(f.name),f.name,"category-button-"+f.name).getPanel(g+1).setPadding(0)}b.addCancel("Cancel",a.onCancel);b.searcher=t({items:"#macro-browser-dialog .dialog-panel-body #category-all .macro-list-item",formId:"macro-browser-search-form",inputId:"macro-browser-search",searcher:function(a,c){var h=null;""!=c&&(b.getCurrentPanel()!=b.getPanel(0)&&b.gotoPanel(0),c=l.searchSummaries(c),h={},d.each(c,
function(){h[this.id]=this}));a.each(function(){!h||this.id in h?d(this).show():d(this).hide()})},submitCallback:function(a,b){""!=b&&1===a.length&&a.click()}});b.page[0].header.append(b.searcher.form);b.page[0].ontabchange=function(a,c){a!=b.getPanel(0,0)&&b.searcher.reset()};q(b);c=d(k.MacroBrowser.insertMacroPanel());c.find("form").submit(function(a){l.complete();return e.stopEvent(a)});d("#macro-browser-preview-link",c).click(function(a){d(this).prop("disabled")||l.previewMacro(b.activeMetadata);
return e.stopEvent(a)});b.addPage().addPanel("X",c,"macro-input-panel").addCancel("Cancel",function(){return a.onCancel()}).addButton("Insert",function(){l.complete()},"ok").getPanel(0).setPadding(0);l.isInFabricEditor()||b.addLink("Select macro",function(a){a.prevPage()},"dialog-back-link");b.getPage(1).element.attr("id","macro-details-page");d("#macro-browser-dialog .dialog-button-panel .ok").before("\x3cspan id\x3d'save-warning-span' class\x3d'hidden'/\x3e");
c=d(k.MacroBrowser.missingUserMacroMetadataPanel({showAdminMessage:u.getBoolean("is-admin")}));b.addPage().addPanel("No macro metadata",c,"missing-metadata-panel").addLink("Back",function(a){a.gotoPage(0);a.searcher.focus()},"dialog-back-link").addCancel("Cancel",function(){return a.onCancel()});b.gotoPage(2);b.addHeader("No macro metadata");b.gotoPanel(0,0);b.ready=!0;return b},
showBrowserSpinner:function(a){var c=d("#macro-browser-dialog");a?c.spin("large"):c.spinStop()},showPreviewSpinner:function(a){var c=d("#macro-browser-preview");a?c.spin("large"):c.spinStop()},updateButtonText:function(a){var c=d("#macro-browser-dialog .dialog-button-panel .ok");"edit"==a?c.text("Save"):c.text("Insert")},enableSaveButton:function(a){d("#macro-browser-dialog .dialog-button-panel .ok").prop("disabled",!a)},setHelpLink:q}}});require("confluence/module-exporter").safeRequire("confluence-macro-browser/macro-browser-UI");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser.js' */
define("confluence-macro-browser/macro-browser","window jquery ajs confluence-macro-browser/macro-browser-utils confluence-macro-browser/macro-browser-editor confluence-macro-browser/macro-browser-fields confluence-macro-browser/macro-browser-model confluence-macro-browser/macro-browser-preview confluence-macro-browser/macro-browser-rest confluence-macro-browser/macro-browser-UI confluence-macro-browser/macro-browser-smartfields confluence-macro-browser/macro-parameter-serializer confluence/macro-js-overrides confluence/api/logger underscore confluence/legacy-message-queue".split(" "),
function(m,f,n,t,u,p,v,w,x,y,z,A,h,k,D,q){function B(a){try{var b=(new DOMParser).parseFromString(['\x3croot xmlns:ac\x3d"http://atlassian.com/ac" xmlns:ri\x3d"http://atlassian.com/ri" \x3e',a,"\x3c/root\x3e"].join(" "),"application/xml");if(b.querySelector("parsererror"))return[""];var d=b.childNodes[0].childNodes,e=[];d.length&&d.forEach(function(a){"ac:rich-text-body"===a.tagName&&(a=a.innerHTML.trim(),a=a.replaceAll('xmlns:ac\x3d"http://atlassian.com/ac"',""),a=a.replaceAll('xmlns:ri\x3d"http://atlassian.com/ri"',
""),e.push(a))});0===e.length&&e.push("");return e}catch(C){return k.logError(C),[""]}}function r(a){"string"===typeof a&&(a=[a]);return Array.isArray(a)?a.map(function(a){return["\x3cac:rich-text-body\x3e",a,"\x3c/ac:rich-text-body\x3e"].join("")}).join(""):""}var a={};p=p(a);a.ParameterFields=p.ParameterFields;a.Field=p.Field;z(a,a.ParameterFields);a.Utils=t;a.Editor=u(a);a.Preview=w(a);a.Model=v(a);a.Rest=x;a.UI=y(a);var g,l=function(b,c){var d={id:b.macroName,successCallback:function(b){b&&b.details&&
(b.details=a.Model.transformMetaDataDefault(b.details));a.Editor.loadMacroInBrowser(b.details,c);l.displayDetails();a.Preview.previewMacro(b.details)},errorCallback:function(a){m.alert("There has been an error loading the macro browser. Please try again or see your system administrator.");l.displayDetails()}};b.alternateId&&(d.alternateId=b.alternateId);l.setUI(c,b.title,b.macroName);a.Rest.fetchMacroMetadataDetails(d)};l.setUI=function(b,c,d){var e="edit"==b?a.editTitle:a.insertTitle;f("#macro-insert-container").hide();a.UI.enableSaveButton(!1);a.UI.updateButtonText(b);
a.dialog.gotoPage(1).addHeader(e.replace(/\{0\}/,c));(b=h.getFunction(d,"beforeDialogShow"))&&b(c);a.dialog.show();a.UI.showBrowserSpinner(!0)};l.displayDetails=function(){a.UI.showBrowserSpinner(!1);a.UI.enableSaveButton(!1);f("#macro-insert-container").show()};a.isOpen=!1;a.isInTinyMceEditor=function(){return m.tinymce&&!!m.tinymce.activeEditor};a.isInFabricEditor=function(){return!a.isInTinyMceEditor()};a.reset=function(){g&&g.resolve&&g.resolve();g=null;a.initMacroBrowserAfterRequest=null;a.initData=
null;a.hasInit=!1;a.metadataList=[];a.aliasMap={};a.fields={};h.reset();a.Macros=h.elements()};a.getMacroJsOverride=h.get;a.setMacroJsOverride=h.put;a.Macros=h.elements();a.hasInit=!1;a.metadataList=[];a.aliasMap={};a.fields={};a.processRequiredParameters=function(){return a.Editor.processRequiredParameters()};a.paramChanged=function(){a.Editor.processRequiredParameters()};a.loadMacroInBrowser=function(b,c){a.Editor.loadMacroInBrowser(b,c)};a.getMacroDefinitionFromForm=function(b){a.Editor.getMacroDefinitionFromForm(b)};
a.getMacroParametersFromForm=function(b){a.Editor.getMacroParametersFromForm(b)};a.previewMacro=function(b){a.Preview.previewMacro(b)};a.previewOnload=function(b){var c=a.dialog&&a.dialog.activeMetadata&&a.dialog.activeMetadata.macroName||null;c&&((c=h.getFunction(c,"postPreview"))&&c(f("#macro-preview-iframe")[0],a.dialog.activeMetadata),n.Editor.disableFrame(b),f(b).click(function(a){if("a"===a.target.tagName.toLowerCase())return(a=f(a.target).attr("href"))&&0!=a.indexOf("#")&&-1==a.indexOf(m.location)&&
m.open(a,"_blank").focus(),!1}))};a.getMacroMetadata=function(b){for(var c=0,d=a.metadataList.length;c<d;c++){var e=a.metadataList[c];if(e.macroName==b)return e}return null};a.getMetadataPromise=function(){return g};a.open=function(b){b||(b={},k.log("No settings to open the macro browser."));var c=b.selectedMacro;!c&&b.presetMacroMetadata&&(c={name:b.presetMacroMetadata.macroName,productContext:b.presetMacroMetadata.productContext||{}});if(c&&c.name){var d=h.getFunction(c.name,"opener");if(d){a.isInFabricEditor()&&
(c.params&&"string"===typeof c.params.__bodyContent&&(c.body=c.params.__bodyContent),b.selectedMacro&&"multiBodiedExtension"===b.selectedMacro.type&&(c.body=B(b.selectedMacro.body)),b.presetMacroMetadata&&b.presetMacroMetadata.formDetails&&b.presetMacroMetadata.formDetails.body&&"MULTI_BODY_RICH_TEXT"===b.presetMacroMetadata.formDetails.body.bodyType&&(c.body=[""]));b&&(a.settings=b);d(c);return}}a.hasInit?a.openMacroBrowser(b):(k.debug("init macro browser"),a.UI.showBrowserSpinner(!0),null!==a.initData&&
f.isEmptyObject(a.initData)?(k.error("Macro browser preload failed. Trying again..."),a.initMacroBrowserAfterRequest=b,a.preLoadMacro()):a.initData?(a.initBrowser(),a.openMacroBrowser(b)):(k.debug("Waiting for macro browser preloading..."),a.initMacroBrowserAfterRequest=b))};a.openMacroBrowser=function(b){a.settings=b;a.selectedMacroDefinition=b.selectedMacro;var c=a.selectedMacroDefinition&&a.selectedMacroDefinition.name||b.presetMacroName;b.presetMacroName&&(b.presetMacroMetadata=a.getMacroMetadata(b.presetMacroName));
var d=b.presetMacroMetadata;if(!d){var e=b.selectedMacro;if(e){var c=e.name.toLowerCase(),c=a.aliasMap[c]||c,g=h.getFunction(c,"updateSelectedMacro"),l=h.getFunction(c,"getMacroDetailsFromSelectedMacro");g&&g(e);l&&(d=l(a.metadataList,e));d||(d=a.getMacroMetadata(e.name))}}e=f("#macro-browser-dialog").find("button.back");d?(k.debug("Open macro browser to edit macro: "+d.macroName),e.hide(),a.replicateSelectMacro(d,b.mode||"edit")):(c?(e.show(),a.dialog.overrideLastTab(),a.dialog.gotoPage(2)):(e.show(),
b.selectedCategory?(b=f("#select-macro-page .dialog-page-menu button").index(f("#category-button-"+b.selectedCategory)),0>b&&(b=0),a.dialog.overrideLastTab(),a.dialog.gotoPanel(0,b)):a.dialog.gotoPage(0)),a.showBrowserDialog());a.isOpen=!0};a.showBrowserDialog=function(){a.dialog.show();a.UI.showBrowserSpinner(!1)};a.complete=function(b){if(f("#macro-browser-dialog .dialog-button-panel .ok").is(":visible:not(:disabled)")){b=a.dialog.activeMetadata;var c=h.getFunction(b.macroName,"manipulateMarkup");
c&&c(b);var c=a.Editor.getMacroDefinitionFromForm(b),d=a.settings.selectedMacro;d?q.push({type:"ATLASSIAN_CONFLUENCE_ANALYTICS_NEXT_TRACK",payload:{source:"macroBrowser",action:"edited",actionSubject:"macro",actionSubjectId:d.name}}):q.push({type:"ATLASSIAN_CONFLUENCE_ANALYTICS_NEXT_TRACK",payload:{source:"macroBrowser",action:"inserted",actionSubject:"macro",actionSubjectId:c.name}});a.afterComplete(c,b)}};a.insertUpdatedMacro=function(b,c){a.settings&&"function"===typeof a.settings.insertUpdatedMacro&&
a.settings.insertUpdatedMacro(b,c)};a.afterComplete=function(b,c){a.isInFabricEditor()&&(a.settings&&a.settings.presetMacroMetadata&&a.settings.presetMacroMetadata.formDetails&&a.settings.presetMacroMetadata.formDetails.body&&"MULTI_BODY_RICH_TEXT"===a.settings.presetMacroMetadata.formDetails.body.bodyType&&(b.body=r(b.body)),a.settings&&a.settings.selectedMacro&&"multiBodiedExtension"===a.settings.selectedMacro.type&&(b.body=r(b.body)));a.settings&&!1!==a.settings.autoClose&&a.close();if(a.settings&&
"function"===typeof a.settings.onComplete)a.settings.onComplete(b,c)};a.cancel=function(){a.close();if(a.settings&&"function"===typeof a.settings.onCancel)a.settings.onCancel();return!1};a.close=function(){this.unknownParams={};this.fields={};a.Preview.removePreviewContainer();this.dialog&&this.dialog.hide();a.isOpen=!1};a.replicateSelectMacro=function(a,c){l(a,c)};a.initBrowser=function(){var b=a.initData;if(!b.categories||!a.metadataList.length)return m.alert("There has been an error loading the macro browser. Please try again or see your system administrator."),
a.UI.showBrowserSpinner(!1),!1;a.editTitle=b.editTitle;a.insertTitle=b.insertTitle;var c;b.categories=f.map(b.categories,function(a){return"hidden-macros"==a.name?(c=a,null):a});b.categories.sort(function(a,b){return a.displayName.toLowerCase()>b.displayName.toLowerCase()?1:-1});c&&n.params.showHiddenUserMacros&&b.categories.push(c);a.dialog=a.UI.createDialog({title:b.title,categories:b.categories,macros:a.metadataList,onClickMacroSummary:function(a,b){a.preventDefault();l(b,"insert")},onSubmit:a.complete,
onCancel:a.cancel});return a.hasInit=!0};a.searchSummaries=function(b,c){c=f.extend({splitRegex:/[\s\-]+/},c);return n.filterBySearch(a.metadataList,b,c)};a.getMacroBody=function(){if(!a.isOpen)throw Error("confluence-macro-browser/macro-browser is not open");var b="",c=f("#macro-insert-container").data("macro-detail"),d=f("#macro-insert-container .macro-body-editor textarea"),e=f("#macro-insert-container .macro-body-div textarea");a.isInFabricEditor()&&c&&c.body&&"PLAIN_TEXT"===c.body.bodyType&&
d.length?b=d.val():e.length?b=e.val():a.selectedMacroDefinition?a.selectedMacroDefinition.body&&(b=a.selectedMacroDefinition.body):a.dialog.activeMetadata&&(b=a.dialog.activeMetadata.formDetails.body.content);return b};a.getMacroParams=function(a){return A.deserialize(a.getAttribute("data-macro-parameters"))};a.getMacroName=function(a){if(a&&a.hasAttribute("data-macro-name"))return a.getAttribute("data-macro-name")};a.isHiddenMacroShown=function(a){return n.params.showHiddenUserMacros&&"_-user-macro-_"==
a.pluginKey};a.hasRequiredParameters=function(a){return a.anyParameterRequired};a.setWhitelist=function(b){a.whitelist=b};a.updateCacheInBackground=function(){a.Rest.loadMacroMetadata({data:a.whitelist?{whitelist:a.whitelist}:{detailed:!1},forceUpdateCache:!0,errorCallback:function(a){k.error("Error updating cached macro browser metadata:");k.error(a)}})};a.preLoadMacro=function(b){b=b||{};a.initData=null;return g&&"pending"===g.state()&&!b.forceUpdateCache?g:g=a.Rest.loadMacroMetadata({data:a.whitelist?
{whitelist:a.whitelist}:{detailed:!1},forceUpdateCache:b.forceUpdateCache,successCallback:function(b){a.initData=b;a.Model.loadMacros(b.macros);a.initMacroBrowserAfterRequest&&(a.initBrowser(),a.openMacroBrowser(a.initMacroBrowserAfterRequest))},errorCallback:function(b){k.error("Error requesting macro browser metadata:");k.error(b);a.initData={}}})};return a});require("confluence/module-exporter").exportModuleAsGlobal("confluence-macro-browser/macro-browser","AJS.MacroBrowser");
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'soy/macro-browser.soy' */
// This file was automatically generated from macro-browser.soy.
// Please don't edit this file by hand.

/**
 * @fileoverview Templates in namespace Confluence.Templates.MacroBrowser.
 */

if (typeof Confluence == 'undefined') { var Confluence = {}; }
if (typeof Confluence.Templates == 'undefined') { Confluence.Templates = {}; }
if (typeof Confluence.Templates.MacroBrowser == 'undefined') { Confluence.Templates.MacroBrowser = {}; }


Confluence.Templates.MacroBrowser.macroSummaryList = function(opt_data, opt_ignored) {
  return '<ol id="category-' + soy.$$escapeHtml(opt_data.category) + '" class="macro-list"></ol>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.macroSummaryList.soyTemplateName = 'Confluence.Templates.MacroBrowser.macroSummaryList';
}


Confluence.Templates.MacroBrowser.macroSummaryItem = function(opt_data, opt_ignored) {
  return '<li class="macro-list-item" tabindex="0" role="button"><h4 class="macro-title"></h4>' + Confluence.Templates.MacroBrowser.macroDescription({description: ''}) + '</li>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.macroSummaryItem.soyTemplateName = 'Confluence.Templates.MacroBrowser.macroSummaryItem';
}


Confluence.Templates.MacroBrowser.macroDescription = function(opt_data, opt_ignored) {
  opt_data = opt_data || {};
  return '<div class="macro-desc">' + ((opt_data.descriptionHtml) ? soy.$$filterNoAutoescape(opt_data.descriptionHtml) : '') + ((opt_data.showDescriptionHelp) ? ' <a href="' + soy.$$escapeHtml(opt_data.descriptionHelpLink) + '" class="macro-doco-link">' + soy.$$escapeHtml('Need help?') + '</a>' : '') + ((opt_data.documentationLink) ? ' <a href="' + soy.$$escapeHtml(opt_data.documentationLink) + '" class="macro-doco-link">' + soy.$$escapeHtml('Documentation') + '</a>' : '') + '</div>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.macroDescription.soyTemplateName = 'Confluence.Templates.MacroBrowser.macroDescription';
}


Confluence.Templates.MacroBrowser.insertMacroPanel = function(opt_data, opt_ignored) {
  return '<div id="macro-insert-container"><input class="macro-name" type="hidden"/><div class="macro-input-fields dialog-panel"><form action="#" class="aui"></form></div><div id="macro-preview-container" class="macro-preview-container dialog-panel"><div class="macro-preview-header"><a id="macro-browser-preview-link" class="refresh-link icon icon-refresh" href="#">' + soy.$$escapeHtml('Refresh') + '</a><span>' + soy.$$escapeHtml('Preview') + '</span></div><div id="macro-browser-preview" class="macro-preview"></div></div><div id="macro-body-editor-container" class="macro-body-editor-container dialog-panel"><div class="macro-body-editor-header"><span>' + soy.$$escapeHtml('Content') + '</span></div><div class="macro-body-editor-wrapper"><div class="macro-body-editor-label">' + soy.$$escapeHtml('Insert text') + '</div><div class="macro-body-editor"><textarea placeholder="' + soy.$$escapeHtml('Type here') + '"></textarea></div></div></div></div>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.insertMacroPanel.soyTemplateName = 'Confluence.Templates.MacroBrowser.insertMacroPanel';
}


Confluence.Templates.MacroBrowser.missingUserMacroMetadataPanel = function(opt_data, opt_ignored) {
  return '<div id="macro-missing-metadata-container"><p>' + 'There is no metadata configured for this macro which means no configuration screen can be presented here.' + '</p>' + ((opt_data.showAdminMessage) ? '<p>' + AJS.format('If this is a user macro then you can add metadata to the template using the \x3ca href\x3d\x22{0}\x22 target\x3d\x22_blank\x22\x3eUser Macro Administration\x3c/a\x3e console.',"/wiki" + '/admin/usermacros.action') + '</p>' : '<p>' + 'You must contact an administrator to configure metadata for this macro.' + '</p>') + '</div>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.missingUserMacroMetadataPanel.soyTemplateName = 'Confluence.Templates.MacroBrowser.missingUserMacroMetadataPanel';
}


Confluence.Templates.MacroBrowser.macroParameter = function(opt_data, opt_ignored) {
  return '<div class="macro-param-div"><label></label><input type="text" class="text"/></div>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.macroParameter.soyTemplateName = 'Confluence.Templates.MacroBrowser.macroParameter';
}


Confluence.Templates.MacroBrowser.macroParameterBoolean = function(opt_data, opt_ignored) {
  return '<div class="checkbox macro-param-div boolean-param"><input class="checkbox" type="checkbox" value="true"/><label></label></div>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.macroParameterBoolean.soyTemplateName = 'Confluence.Templates.MacroBrowser.macroParameterBoolean';
}


Confluence.Templates.MacroBrowser.macroParameterSelect = function(opt_data, opt_ignored) {
  return '<div class="macro-param-div"><label></label><select class="select"></select></div>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.macroParameterSelect.soyTemplateName = 'Confluence.Templates.MacroBrowser.macroParameterSelect';
}


Confluence.Templates.MacroBrowser.macroParameterHidden = function(opt_data, opt_ignored) {
  return '<div class="macro-param-div"><input type="hidden"/></div>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.macroParameterHidden.soyTemplateName = 'Confluence.Templates.MacroBrowser.macroParameterHidden';
}


Confluence.Templates.MacroBrowser.macroParameterDesc = function(opt_data, opt_ignored) {
  return '<div class="macro-param-desc">' + soy.$$filterNoAutoescape(opt_data.description) + '</div>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.macroParameterDesc.soyTemplateName = 'Confluence.Templates.MacroBrowser.macroParameterDesc';
}


Confluence.Templates.MacroBrowser.macroBody = function(opt_data, opt_ignored) {
  return '<div class="macro-body-div"><label>' + soy.$$escapeHtml('Body text') + '</label><textarea class="monospaceInput textarea" type="text" rows="10"></textarea></div>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.macroBody.soyTemplateName = 'Confluence.Templates.MacroBrowser.macroBody';
}


Confluence.Templates.MacroBrowser.helpLink = function(opt_data, opt_ignored) {
  return '' + Confluence.Templates.Dialog.helpLink({href: "https://confluence.atlassian.com/display/ConfCloud/Macros"});
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.helpLink.soyTemplateName = 'Confluence.Templates.MacroBrowser.helpLink';
}


Confluence.Templates.MacroBrowser.gadgetLink = function(opt_data, opt_ignored) {
  return '<a class=\'macro-uri\' href="' + soy.$$escapeHtml(opt_data.url) + '" title="' + soy.$$escapeHtml(opt_data.url) + '" target=\'_blank\'>' + soy.$$escapeHtml('Gadget URL') + '</a>';
};
if (goog.DEBUG) {
  Confluence.Templates.MacroBrowser.gadgetLink.soyTemplateName = 'Confluence.Templates.MacroBrowser.gadgetLink';
}

}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-facade.js' */
define("confluence-macro-browser/macro-browser-facade",["confluence-macro-browser/macro-browser","window"],function(b,c){var a=c.tinymce;return{getTinyMceMacroBrowser:function(){return a&&a.confluence&&a.confluence.macrobrowser||null},isInTinyMceEditor:function(){return a&&!!a.activeEditor},insert:function(a){if(this.isInTinyMceEditor())return this.getTinyMceMacroBrowser().macroBrowserComplete(a);b.afterComplete&&b.afterComplete(a)},saveMacro:function(a){this.isInTinyMceEditor()||b.insertUpdatedMacro&&
b.insertUpdatedMacro(a)},cancel:function(){if(this.isInTinyMceEditor())return this.getTinyMceMacroBrowser().macroBrowserCancel();b.cancel&&b.cancel()},getTinyMceMacroBrowserIfHave:function(){return this.isInTinyMceEditor()?this.getTinyMceMacroBrowser():null}}});
}catch(e){WRMCB(e)};
;
try {
/* module-key = 'com.atlassian.confluence.plugins.confluence-macro-browser:macro-browser-js', location = 'js/macro-browser-preload.js' */
define("confluence-macro-browser/macro-browser-preload",["jquery","ajs","window"],function(a,b,c){return{macroBrowserPreload:function(){a(c).bind("render-content-loaded",function(c,d){a("#macro-preview-iframe").contents().find("body")[0]==d&&b.MacroBrowser.previewOnload(d)});b.MacroBrowser.preLoadMacro()}}});require("confluence/module-exporter").safeRequire("confluence-macro-browser/macro-browser-preload",function(a){require("ajs").toInit(a.macroBrowserPreload)});
}catch(e){WRMCB(e)};