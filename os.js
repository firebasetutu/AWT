const os = require('os')
console.log('Operating System : ', os.type());
console.log('Platform : ', os.platform());
console.log('Architecture : ', os.arch());
const cpus = os.cpus();
console.log('No.Of CPU', cpus.length)
for(i in cpus)
    console.log(cpus[i])