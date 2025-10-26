import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Bell, BellOff } from "lucide-react";
import { toast } from "sonner";

export const NotificationManager = () => {
  const [permission, setPermission] = useState<NotificationPermission>("default");
  const [reminderEnabled, setReminderEnabled] = useState(false);

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission);
    }
    
    const enabled = localStorage.getItem("healthReminders") === "true";
    setReminderEnabled(enabled);
    
    if (enabled) {
      scheduleReminders();
    }
  }, []);

  const requestPermission = async () => {
    if ("Notification" in window) {
      const result = await Notification.requestPermission();
      setPermission(result);
      
      if (result === "granted") {
        toast.success("Notifications enabled!");
        setReminderEnabled(true);
        localStorage.setItem("healthReminders", "true");
        scheduleReminders();
      } else {
        toast.error("Notification permission denied");
      }
    }
  };

  const disableReminders = () => {
    setReminderEnabled(false);
    localStorage.setItem("healthReminders", "false");
    toast.info("Reminders disabled");
  };

  const scheduleReminders = () => {
    // Schedule reminders at specific times
    const now = new Date();
    const reminders = [
      { hour: 9, message: "Good morning! Don't forget to log your health data 🌅" },
      { hour: 14, message: "Afternoon check-in! How's your water intake? 💧" },
      { hour: 20, message: "Evening reminder! Time to log today's activities 🌙" },
    ];

    reminders.forEach(({ hour, message }) => {
      const reminderTime = new Date();
      reminderTime.setHours(hour, 0, 0, 0);
      
      if (reminderTime > now) {
        const timeUntil = reminderTime.getTime() - now.getTime();
        setTimeout(() => {
          if (localStorage.getItem("healthReminders") === "true") {
            new Notification("Health Tracker Reminder", {
              body: message,
              icon: "/favicon.ico",
              badge: "/favicon.ico",
            });
          }
        }, timeUntil);
      }
    });
  };

  if (!("Notification" in window)) {
    return null;
  }

  return (
    <div>
      {permission !== "granted" ? (
        <Button
          variant="outline"
          size="sm"
          onClick={requestPermission}
          className="gap-2"
        >
          <Bell className="h-4 w-4" />
          Enable Reminders
        </Button>
      ) : reminderEnabled ? (
        <Button
          variant="outline"
          size="sm"
          onClick={disableReminders}
          className="gap-2"
        >
          <BellOff className="h-4 w-4" />
          Disable Reminders
        </Button>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setReminderEnabled(true);
            localStorage.setItem("healthReminders", "true");
            scheduleReminders();
            toast.success("Reminders enabled!");
          }}
          className="gap-2"
        >
          <Bell className="h-4 w-4" />
          Enable Reminders
        </Button>
      )}
    </div>
  );
};