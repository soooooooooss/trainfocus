
export const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.floor(minutes % 60);

    if (hours > 0) {
        return `${hours}時間 ${mins}分`;
    }
    return `${mins}分`;
};
