// scanPorts.js

let net = require('net');

let commonPorts = [
    { port: 21,  name: 'FTP',   desc: 'File Transfer' },
    { port: 22,  name: 'SSH',   desc: 'Secure Shell' },
    { port: 80,  name: 'HTTP',  desc: 'Web Server' },
    { port: 443, name: 'HTTPS', desc: 'Secure Web Server' }
];

function scanPort(ipAddress, portObj)
{
    let scanner = new net.Socket();
    scanner.setTimeout(1000);

    let label = 'Port ' + portObj.port + ' (' + portObj.name + ' - ' + portObj.desc + ')';

    scanner.on('connect', function()
    {
        ge('scanOutputDiv').value += label + ' is OPEN\n';
        scanner.destroy();
    });

    scanner.on('timeout', function()
    {
        ge('scanOutputDiv').value += label + ' is closed\n';
        scanner.destroy();
    });

    scanner.on('error', function()
    {
        ge('scanOutputDiv').value += label + ' is closed\n';
        scanner.destroy();
    });

    scanner.connect(portObj.port, ipAddress);
}

function scanPorts()
{
    let targetIp = '127.0.0.1';

    for (let i = 0; i < commonPorts.length; i++)
    {
        scanPort(targetIp, commonPorts[i]);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

