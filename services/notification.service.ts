import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

class NotificationService {
  async requestPermissions(): Promise<boolean> {
    try {
      if (!Device.isDevice) {
        console.warn('Notifications require a physical device');
        return false;
      }

      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.warn('Notification permission not granted');
        return false;
      }

      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF6B9D',
        });
      }

      return true;
    } catch (error) {
      console.error('Error requesting notification permissions:', error);
      return false;
    }
  }

  async scheduleNotification(
    title: string,
    body: string,
    seconds: number = 5,
    data?: any
  ): Promise<string | null> {
    try {
      const trigger = seconds > 0 ? { seconds } as Notifications.TimeIntervalTriggerInput : null;
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
          sound: true,
        },
        trigger,
      });
      return id;
    } catch (error) {
      console.error('Error scheduling notification:', error);
      return null;
    }
  }

  async sendNotification(title: string, body: string, data?: any): Promise<string | null> {
    try {
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
          sound: true,
        },
        trigger: null,
      });
      return id;
    } catch (error) {
      console.error('Error sending notification:', error);
      return null;
    }
  }

  async cancelNotification(notificationId: string): Promise<void> {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  }

  async cancelAllNotifications(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  async getBadgeCount(): Promise<number> {
    return await Notifications.getBadgeCountAsync();
  }

  async setBadgeCount(count: number): Promise<void> {
    await Notifications.setBadgeCountAsync(count);
  }

  async clearBadge(): Promise<void> {
    await Notifications.setBadgeCountAsync(0);
  }

  async notifyOrderPlaced(orderNumber: string): Promise<void> {
    await this.sendNotification(
      '🌸 Order Placed!',
      `Order #${orderNumber} has been confirmed. We'll notify you when it's ready for delivery.`,
      { type: 'order_placed', orderNumber }
    );
  }

  async notifyOrderShipped(orderNumber: string): Promise<void> {
    await this.sendNotification(
      '🚚 Order Shipped!',
      `Order #${orderNumber} is on its way! Track your delivery in the app.`,
      { type: 'order_shipped', orderNumber }
    );
  }

  async notifyOrderDelivered(orderNumber: string): Promise<void> {
    await this.sendNotification(
      '✅ Order Delivered!',
      `Order #${orderNumber} has been delivered. Enjoy your beautiful flowers!`,
      { type: 'order_delivered', orderNumber }
    );
  }

  async notifyPromotion(title: string, message: string): Promise<void> {
    await this.sendNotification(
      `💐 ${title}`,
      message,
      { type: 'promotion' }
    );
  }

  async notifyCartReminder(): Promise<void> {
    await this.scheduleNotification(
      '🛒 Items in Your Cart',
      'You have items waiting in your cart. Complete your order now!',
      3600,
      { type: 'cart_reminder' }
    );
  }
}

export const notificationService = new NotificationService();
