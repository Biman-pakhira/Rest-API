const fs = require('node:fs');


fs.writeFile("justpractice/index.html", "<h1>hello</h1>", function(err){
    if(err) console.log(err);
    else console.log("done");
})
fs.appendFile("justpractice/index.html", "<p>This is Biman Pakhira</p>", function(err){
    if(err) console.log(err)
    else console.log("done")
})