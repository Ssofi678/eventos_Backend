export const generateEventNotifications = (
   bookings: any[]
) => {

   const notifications = [];

   const now = new Date();

   for (const booking of bookings) {

      const bookingDate = new Date(
         `${booking.fecha}T${booking.hora}`
      );

      const diffMs =
         bookingDate.getTime() -
         now.getTime();

      const diffHours =
         diffMs / (1000 * 60 * 60);

      if (
         diffHours <= 48 &&
         diffHours > 24
      ) {

         notifications.push({
            message:
            `📅 El evento de ${booking.cliente}
            es en 2 días`
         });
      }

      else if (
         diffHours <= 24 &&
         diffHours > 4
      ) {

         notifications.push({
            message:
            `⏰ El evento de ${booking.cliente}
            es mañana`
         });
      }

      else if (
         diffHours <= 4 &&
         diffHours > 0
      ) {

         notifications.push({
            message:
            `🚨 El evento de ${booking.cliente}
            comienza en menos de 4 horas`
         });
      }
   }

   return notifications;
};