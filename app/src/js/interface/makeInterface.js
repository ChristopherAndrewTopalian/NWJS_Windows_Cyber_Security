// makeInterface.js

function makeInterface()
{
    let theTitle = ce('a');
    theTitle.id = 'theTitle';
    theTitle.href = 'https://github.com/ChristopherAndrewTopalian/CATopalian_NWJS_Cyber_Security';
    theTitle.target = '_blank';
    theTitle.textContent = 'CATopalian NWJS Cyber Security';
    theTitle.style.fontSize = '15px';
    theTitle.style.fontWeight = 'bold';
    theTitle.style.fontFamily = 'Arial';
    theTitle.style.textDecoration = 'none';
    theTitle.style.color = 'rgb(170, 170, 170)';
    ba(theTitle);

    //-//

    ba(ce('hr'));

    //-//

    let privacyBtn = ce('button');
    privacyBtn.textContent = 'Check Mic & Webcam';
    privacyBtn.onclick = function()
    {
        clickSound();
        let out = ge('privacyOutputDiv');
        out.value += '----------------\n';
        out.value += new Date().toLocaleString() + '\n';

        let micApps = checkActiveDevice('microphone');
        let camApps = checkActiveDevice('webcam');

        if (micApps.length > 0)
        {
            out.value += 'MICROPHONE IN USE BY:\n' + micApps.join('\n') + '\n';
        }
        else
        {
            out.value += 'Microphone is clear.\n';
        }

        if (camApps.length > 0)
        {
            out.value += 'WEBCAM IN USE BY:\n' + camApps.join('\n') + '\n';
        }
        else
        {
            out.value += 'Webcam is clear.\n';
        }

        setTimeout(function()
        {
            ge('privacyOutputDiv').scrollTo({
            top: ge('privacyOutputDiv').scrollHeight - 22,
            behavior: "smooth"
            });
        }, 1000);
    };
    ba(privacyBtn);

    ba(ce('hr'));

    //-//

    let privacyOutputDiv = ce('textarea');
    privacyOutputDiv.id = 'privacyOutputDiv';
    ba(privacyOutputDiv);

    //-//

    let scanBtn = ce('button');
    scanBtn.textContent = 'Scan Ports';
    scanBtn.onclick = function()
    {
        clickSound();
        ge('scanOutputDiv').value += '----------------\n';
        let dateTime = new Date().toLocaleString();
        ge('scanOutputDiv').value += dateTime + '\n';

        scanPorts();

        setTimeout(function()
        {
            ge('scanOutputDiv').scrollTo({
            top: ge('scanOutputDiv').scrollHeight - 22,
            behavior: "smooth"
            });
        }, 1000);
    };
    ba(scanBtn);

    //-//

    let scanContainer = ce('div');
    scanContainer.style.display = 'flex';
    scanContainer.style.flexDirection = 'row';
    scanContainer.style.width = '100%';
    ba(scanContainer);

    //-//

    let scanOutputDiv = ce('textarea');
    scanOutputDiv.id = 'scanOutputDiv';
    scanContainer.append(scanOutputDiv);

    let scanExplaination = ce('textarea');
    scanExplaination.id = 'scanExplaination';
    scanExplaination.value = `Port 21 (File Transfer),
Port 22 (Secure Shell),
Port 80 (Web Server),
Port 443 (Secure Web Server)`;
    ba(scanExplaination);

    //-//

    let scanInfo = ce('textarea');
    scanInfo.value = `The IP address 127.0.0.1 is a very special, worldwide recognized address called the Loopback Address. It is also commonly referred to as localhost.`;
    scanInfo.style.width = '100%';
    scanInfo.style.color = 'rgb(170, 170, 170)';
    ba(scanInfo);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

