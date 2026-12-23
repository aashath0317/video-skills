// Runs in the After Effects window that is open. Never quits it. Closes only projects Claude saved (Tallo, FydBlock), and keeps a copy if they hold unsaved changes.
(function () {
  var here = File($.fileName).parent.fsName.replace(/\\/g, "/") + "/", err = "ok", P, c, OUTD = "C:/SET-YOUR-PROJECT-FOLDER/ae/", f0 = app.project ? app.project.file : null, n0 = f0 ? File.decode(f0.name) : "";
  if ((f0 && n0 != "Tallo.aep" && n0 != "FydBlock.aep") || (!f0 && app.project && app.project.numItems > 0)) { alert("Another project is open, so Claude did not build FydBlock here."); return; }
  app.beginSuppressDialogs();
  var kept = ""; if (f0 && app.project.dirty === true) { kept = f0.parent.fsName + "/" + n0.replace(".aep", " - your changes " + new Date().getTime() + ".aep"); app.project.save(File(kept)); }
  if (app.project) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
  app.newProject(); P = app.project; P.bitsPerChannel = 16;
  function rdf(n) { var f = File(here + n); f.encoding = "UTF-8"; f.open("r"); var s = f.read(); f.close(); return s; }
  try { eval(rdf("lib.jsx") + "\n" + rdf("scenes.jsx") + "\n" + rdf("main.jsx")); main(here); } catch (e) { err = "ERROR " + e.toString() + " line " + e.line; }
  for (var i = 1; i <= P.numItems; i++) if (P.item(i).name == "FYDBLOCK - MASTER") c = P.item(i);
  if (!c) c = P.items.addComp("LOG", 16, 16, 1, 1, 25);
  c.comment = "LOGSTART " + err + " | " + (typeof LOG == "undefined" ? "" : LOG.join(" ; ")) + (kept ? " ; kept " + kept : "") + " LOGEND";
  P.save(File(OUTD + "FydBlock.aep")); app.endSuppressDialogs(false);
})();
