// checkDevice.js

let childProcess = require('child_process');
let path = require('path');

function getRunningExes()
{
    let output = childProcess.execSync('tasklist /FO CSV /NH', { encoding: 'utf8' });
    let lines = output.split('\n');
    let running = {};

    for (let i = 0; i < lines.length; i++)
    {
        let line = lines[i].trim();
        if (line.length > 0)
        {
            let exeName = line.split(',')[0].replace(/"/g, '').toLowerCase();
            running[exeName] = true;
        }
    }

    return running;
}

// deviceType can be 'microphone' or 'webcam'
function checkActiveDevice(deviceType)
{
    let regPath = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\CapabilityAccessManager\\ConsentStore\\' + deviceType + '\\NonPackaged';
    let runningExes = getRunningExes();
    let activeApps = [];

    let regOutput = '';
    try
    {
        regOutput = childProcess.execSync('reg query "' + regPath + '" /s', { encoding: 'utf8' });
    }
    catch (err)
    {
        return activeApps;
    }

    let blocks = regOutput.split('HKEY_CURRENT_USER\\');

    for (let i = 1; i < blocks.length; i++)
    {
        let block = blocks[i];
        let lines = block.split('\n');
        let keyLine = lines[0].trim();

        // Only inspect individual app subkeys under NonPackaged
        let splitMarker = 'NonPackaged\\';
        let markerIndex = keyLine.indexOf(splitMarker);
        if (markerIndex === -1)
        {
            continue;
        }

        // Check if LastUsedTimeStop is 0x0 (meaning the session is still open)
        let isOpen = /LastUsedTimeStop\s+REG_QWORD\s+0x0\b/.test(block);
        let hasStarted = /LastUsedTimeStart\s+REG_QWORD\s+0x[1-9a-fA-F]/.test(block);

        if (isOpen && hasStarted)
        {
            let rawPath = keyLine.substring(markerIndex + splitMarker.length);
            let cleanPath = rawPath.replace(/#/g, '\\');
            let exeOnly = path.basename(cleanPath).toLowerCase();

            // Verify the .exe is actually running right now (filters out stale entries)
            if (runningExes[exeOnly])
            {
                activeApps.push(cleanPath);
            }
        }
    }

    return activeApps;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

