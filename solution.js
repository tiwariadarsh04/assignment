function solution(D) {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const weekMap = { "Mon": null, "Tue": null, "Wed": null, "Thu": null, "Fri": null, "Sat": null, "Sun": null };
    const countMap = { "Mon": 0, "Tue": 0, "Wed": 0, "Thu": 0, "Fri": 0, "Sat": 0, "Sun": 0 };

    for (let date in D) {
        let dayIdx = new Date(date).getDay(); 
        let day = days[dayIdx];
        if (weekMap[day] === null) weekMap[day] = 0;
        weekMap[day] += D[date];
        countMap[day]++;
    }


    const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    let i = 0;

    while (i < weekDays.length) {
        if (countMap[weekDays[i]] === 0) {
       
            let prevIdx = (i - 1 + 7) % 7;
            while (countMap[weekDays[prevIdx]] === 0) {
                prevIdx = (prevIdx - 1 + 7) % 7;
            }
            let nextIdx = (i + 1) % 7;
            while (countMap[weekDays[nextIdx]] === 0) {
                nextIdx = (nextIdx + 1) % 7;
            }

            let prevVal = weekMap[weekDays[prevIdx]];
            let nextVal = weekMap[weekDays[nextIdx]];
            let gap = (nextIdx - prevIdx + 7) % 7;

            for (let j = 1; j < gap; j++) {
                let missingIdx = (prevIdx + j) % 7;
                if (countMap[weekDays[missingIdx]] === 0) {
                    weekMap[weekDays[missingIdx]] = prevVal + Math.round(((nextVal - prevVal) * j) / gap);
                    countMap[weekDays[missingIdx]] = 1; 
                }
            }
            i = nextIdx;
        } else {
            i++;
        }
    }

    return weekMap;
}

module.exports = solution;
