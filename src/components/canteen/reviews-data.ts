export type GoogleReview = {
  id: string;
  author: string;
  meta: string;
  profileUrl: string;
  timeAgo: string;
  badge?: string;
  priceInfo?: string;
  text: string;
  reaction?: string;
  ownerReply?: {
    timeAgo: string;
    text: string;
  };
};

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "the-bruh",
    author: "The Bruh",
    meta: "Local Guide · 108 reviews · 285 photos",
    profileUrl: "https://www.google.com/maps/contrib/103404440521083336351/reviews?hl=en-IN",
    timeAgo: "a week ago",
    badge: "New",
    text: "A must try for their earthy ambience and pleasent service ! A lot of good veg food varieties at a very reasonable price ! The ambience is too good . Their chat items were top notch and filter coffee is a must try ! Wouldn’t recommend the noodles here ! A must visit hangout with your friends , do not miss it !",
    ownerReply: {
      timeAgo: "a week ago",
      text: "Thank you for such a lovely review! We're glad you enjoyed the earthy ambience, our chaat and especially the Chikmangalur filter coffee. We've also taken note of your feedback. There's plenty more on the menu we'd love for you to try. Your table is waiting at Canteen Coimbatore!",
    },
  },
  {
    id: "chalapathi-peela",
    author: "Chalapathi Peela",
    meta: "Local Guide · 371 reviews · 937 photos",
    profileUrl: "https://www.google.com/maps/contrib/117621700766052759544/reviews?hl=en-IN",
    timeAgo: "4 months ago",
    text: "Great place to have tea/coffee or snacks with friends and for youth..I liked this place...",
    reaction: "❤️ 1",
    ownerReply: {
      timeAgo: "4 months ago",
      text: "Thank you for your kind words! We're so happy you enjoyed spending time with friends over tea, coffee and snacks at Canteen Coimbatore. We'll keep your table ready for the next catch-up.",
    },
  },
  {
    id: "mv-rao",
    author: "MV Rao",
    meta: "Local Guide · 1,120 reviews · 6,173 photos",
    profileUrl: "https://www.google.com/maps/contrib/104579303962893759879/reviews?hl=en-IN",
    timeAgo: "2 months ago",
    priceInfo: "Other | ₹1–200",
    text: "Great place to hang out have open area seating as well as i doors, had Delhi samosa chaat different from Ragada samosa and paani poori both were good to the taste, nice ambinace and good seating for a casual snack, have a large menu to choose from. 4 WH parking can be tough bit one find a spot around the place .",
    reaction: "🙏 1",
    ownerReply: {
      timeAgo: "a week ago",
      text: "Thank you for such a detailed review! We're glad you enjoyed the Delhi Samosa Chaat, Pani Puri, ambience and seating. Hope to have you back for more snack-time favourites at Canteen Coimbatore. Your table is waiting!",
    },
  },
  {
    id: "roshni-sabu",
    author: "Roshni Sabu",
    meta: "Local Guide · 72 reviews · 311 photos",
    profileUrl: "https://www.google.com/maps/contrib/103587538807254088166/reviews?hl=en-IN",
    timeAgo: "4 months ago",
    text: "Went to meet a friend and they made me get up from where i was sitting for another set of people. Food and drinks were average",
    ownerReply: {
      timeAgo: "3 months ago",
      text: "We’re sorry your visit didn’t quite go the way you’d hoped, especially when you were there to catch up with a friend. We understand how disappointing that can feel. We hope you’ll give us another chance to make your next visit a better one.",
    },
  },
  {
    id: "prashant-thottassery",
    author: "Prashant Thottassery",
    meta: "Local Guide · 114 reviews · 6 photos",
    profileUrl: "https://www.google.com/maps/contrib/110202388889947823640/reviews?hl=en-IN",
    timeAgo: "3 months ago",
    text: "I'm sorry but this place is a real scam.. especially when u order online. The portion quantity is absolutely not sufficient for the charges, the papdi chaat has five papdi and only around 150 gms including the container.. isn't this",
    ownerReply: {
      timeAgo: "3 months ago",
      text: "Thank you for sharing your feedback. We’re sorry you felt the portion size didn’t justify the price, especially with your first order. We understand how disappointing that can be. We’ll definitely take a closer look at the portioning for our delivery orders and share your feedback with the team.",
    },
  },
  {
    id: "vstudbio",
    author: "Vstudbio",
    meta: "Local Guide · 22 reviews · 191 photos",
    profileUrl: "https://www.google.com/maps/contrib/117927323297614550560/reviews?hl=en-IN",
    timeAgo: "10 months ago",
    priceInfo: "Lunch | ₹200–400",
    text: "The food was delicious. Dahi Papdi Chat 5/5. Special Vada pav 5/5",
    reaction: "❤️ 1",
    ownerReply: {
      timeAgo: "10 months ago",
      text: "Thank you for sitting with us and sharing this so thoughtfully. We’re really happy you enjoyed the food and warm cups, knowing they added to your time here means a lot to us. We hope Canteen Coimbatore continues to be a place you come back to, slowly, comfortably, whenever you feel like pausing again.",
    },
  },
  {
    id: "pranesh-s",
    author: "Pranesh s",
    meta: "Local Guide · 59 reviews · 361 photos",
    profileUrl: "https://www.google.com/maps/contrib/103920524148721877874/reviews?hl=en-IN",
    timeAgo: "9 months ago",
    priceInfo: "Other | ₹1–200",
    text: "Been here a couple of times mostly for evening snacks, tasty food I love the bhel over there as well as Bombay sandwich.",
    ownerReply: {
      timeAgo: "9 months ago",
      text: "So happy you’ve been coming back to Canteen Coimbatore. Glad the bhel, Bombay sandwich, and the space stood out for you. Hope you keep finding your pauses here.",
    },
  },
  {
    id: "balaji-mk",
    author: "BALAJI MK",
    meta: "Local Guide · 178 reviews · 1,402 photos",
    profileUrl: "https://www.google.com/maps/contrib/111008987610027356753/reviews?hl=en-IN",
    timeAgo: "8 months ago",
    priceInfo: "Other | ₹1–200",
    text: "Canteen Cafe has a great menu with plenty of options and a very relaxing atmosphere. The seating is comfortable, making it a nice spot to hang out and enjoy snacks and beverages. The food taste is definitely a plus! However, parking can be",
    reaction: "❤️ 2",
    ownerReply: {
      timeAgo: "7 months ago",
      text: "Thank you so much for taking out time to write a wonderful review. It helps a place like ours grow. We hope the minor inconvenience is not faced the next time you visit us.",
    },
  },
  {
    id: "anush-coimbatore",
    author: "Anush coimbatore",
    meta: "Local Guide · 356 reviews · 2,005 photos",
    profileUrl: "https://www.google.com/maps/contrib/114899147669996860476/reviews?hl=en-IN",
    timeAgo: "6 months ago",
    priceInfo: "Dinner | ₹200–400",
    text: "Ambiance is good. But inside there is space to put on more tables n chairs, but they have left that place open.",
    ownerReply: {
      timeAgo: "6 months ago",
      text: "Thank you for taking the time to share such detailed feedback. We’re glad you enjoyed the ambience, bhel puri, murukku sandwich, dessert, and the service at Canteen Coimbatore. At the same time, we truly appreciate the honest feedback on other things and will share it with our team as we continue refining the experience.",
    },
  },
  {
    id: "yuvraj-kad",
    author: "Yuvraj Kad",
    meta: "Local Guide · 25 reviews · 70 photos",
    profileUrl: "https://www.google.com/maps/contrib/104535100858775608186/reviews?hl=en-IN",
    timeAgo: "10 months ago",
    text: "Canteen Coimbatore is well worth a visit for its relaxed ambience, good coffee, and friendly service — especially if you’re in R.S. Puram and looking for a pleasant café experience in the city!",
  },
];
