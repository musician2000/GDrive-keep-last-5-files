function keepLastFiveZipInFolder() {
  var folderId = '1f9szzGExNcsqbTbIU3GsPZJzFJ-n8Cej'; // replace with your folder ID
  var folder = DriveApp.getFolderById(folderId);

  // Collect ZIP files only
  var zipFiles = [];
  var iterator = folder.getFiles();
  while (iterator.hasNext()) {
    var file = iterator.next();
    var name = file.getName();
    // Simple filter: ends with .zip (case-insensitive)
    if (name && name.toLowerCase().endsWith('.zip')) {
      zipFiles.push({
        id: file.getId(),
        name: file.getName(),
        date: file.getDateCreated() // or use file.getLastUpdated()
      });
    }
  }

  // Sort by date descending (newest first)
  zipFiles.sort(function(a, b) {
    return b.date - a.date;
  });

  // Keep the first 5 ZIP files, permanently delete the rest
  var deletedCount = 0;
  for (var i = 5; i < zipFiles.length; i++) {
    try {
      Drive.Files.remove(zipFiles[i].id); // permanently deletes from Drive
      deletedCount++;
      Logger.log('Deleted: ' + zipFiles[i].name);
    } catch (e) {
      Logger.log('Error deleting ' + zipFiles[i].name + ': ' + e.toString());
    }
  }

  Logger.log('Successfully deleted ' + deletedCount + ' ZIP files. Kept the last 5.');
}
