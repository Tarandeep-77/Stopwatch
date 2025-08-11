let milliSeconds = document.getElementById('milli')
let seconds = document.getElementById('sec')
let minutes = document.getElementById('min')
let hours = document.getElementById('hr')

let lapBtn = document.getElementById('lapBtn')
let lapList = document.getElementById('lapList')

let lap_box = document.getElementById('lap_box')
lap_box.style.display = "none"

function printLapTime() {
    if (milliSeconds.innerHTML == "00" && seconds.innerHTML == "00") {
        alert("Please start the stopwatch first!!");
        return;
    }

    let nowSec = seconds;
    let nowMin = minutes;
    let nowHr = hours;
    let nowMilli = milliSeconds;

    let str = nowHr.innerText + ":" + nowMin.innerText + ":" + nowSec.innerText + ":" + nowMilli.innerText;

    lap_box.style.display = "block"
    let item = document.createElement('li')
    item.id = "list"
    item.innerHTML = str;
    lapList.appendChild(item)

}
lapBtn.addEventListener('click', printLapTime);

let startBtn = document.getElementById('start')
startBtn.addEventListener('click', start)

let milli = 0;
let sec = 0;
let min = 0;
let hr = 0;

let timer = false;

function start() {

    if (startBtn.innerHTML === "Stop") {
        lapBtn.innerHTML = "Reset"
        if (lapBtn.innerHTML === "Reset") {
            lapBtn.addEventListener('click', () => {
                reset();
            })
        }
        stop();
        startBtn.innerHTML = "Start";
        return;
    }

    timer = true;
    timer_func();

    startBtn.innerHTML = "Stop";
}

function stop() {
    timer = false;
}

function reset() {
    location.reload();
}

function timer_func() {
    if (timer == true) {
        milli += 1;
        if (milli == 100) {
            sec += 1;
            milli = 0;
        }
        if (sec == 60) {
            min += 1;
            sec = 0;
        }
        if (min == 60) {
            hr += 1;
            min = 0;
        }
        let getmill = milli;
        let getSec = sec;
        let getMin = min;
        let getHr = hr;

         if(milli<10){
            getmill = "0" + milli;
         }
        if (sec < 10) {
            getSec = "0" + sec;
        }
        if (min < 10) {
            getMin = "0" + min;
        }
        if (hr < 10) {
            getHr = "0" + hr;
        }

        setTimeout(timer_func, 10)
        document.getElementById('milli').innerHTML = getmill;
        document.getElementById('sec').innerHTML = getSec;
        document.getElementById('min').innerHTML = getMin;
        document.getElementById('hr').innerHTML = getHr;
    }
}