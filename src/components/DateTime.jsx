import React, { useState, useEffect } from 'react';

const DateTime = () => {
  const getFormattedDate = () => {
    const now = new Date();
    const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const dayName = days[now.getDay()];
    const dayNum = now.getDate();
    const monthName = months[now.getMonth()];
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${dayName} ${dayNum} ${monthName} ${hours}:${minutes}${ampm}`;
  };

  const [dateTime, setDateTime] = useState(getFormattedDate());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(getFormattedDate());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>{dateTime}</div>
  );
};

export default DateTime;
