function solution(D) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    function getDayName(dateStr) {
        const date = new Date(dateStr);
        const idx = (date.getDay() + 6) % 7;
        return days[idx];
    }
    const weekSums = {};
    days.forEach(day => weekSums[day] = 0);
    for (let dateStr in D) {
        const dayName = getDayName(dateStr);
        weekSums[dayName] += D[dateStr];
    }
    for (let i = 0; i < days.length; i++) {
        if (weekSums[days[i]] === 0) {
            let prevIdx = (i - 1 + 7) % 7;
            let nextIdx = (i + 1) % 7;
            while (weekSums[days[prevIdx]] === 0) prevIdx = (prevIdx - 1 + 7) % 7;
            while (weekSums[days[nextIdx]] === 0) nextIdx = (nextIdx + 1) % 7;
            weekSums[days[i]] = Math.floor((weekSums[days[prevIdx]] + weekSums[days[nextIdx]]) / 2);
        }
    }
    return weekSums;
}
module.exports = solution;
