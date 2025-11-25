export const TimeSinceEventCode = `const [time, setTime] = useState();

useEffect(() => {
  const updateTime = () => setTime(updatedTime);

  // Initial update
  updateTime();

  // Update every second
  const intervalId = setInterval(updateTime, 1000);

  return () => clearInterval(intervalId);
}, [initialEventDate]);`;
