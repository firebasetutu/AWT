const fs = require('fs')
fs.writeFile("b.txt", "utf-8 hi hello", (err,data)=>{
    if(err){
        console.log(err)
        return
    }
});