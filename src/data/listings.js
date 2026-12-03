const img = (seed) =>
  [1, 2, 3, 4].map((n) => `https://picsum.photos/seed/${seed}${n}/600/600`)

const listings = [
  { id: 1, category: 'beach', location: 'Candolim, Goa', description: 'Beachfront villa with private pool', dates: '12–17 Dec', price: 8500, rating: 4.92, images: img('goa') },
  { id: 2, category: 'cabins', location: 'Manali, Himachal Pradesh', description: 'Cosy wooden cabin with mountain view', dates: '5–10 Jan', price: 4200, rating: 4.88, images: img('manali') },
  { id: 3, category: 'trending', location: 'Bengaluru, Karnataka', description: 'Stylish loft near Indiranagar', dates: '20–25 Dec', price: 3600, rating: 4.76, images: img('blr') },
  { id: 4, category: 'pools', location: 'Udaipur, Rajasthan', description: 'Heritage haveli with infinity pool', dates: '8–13 Jan', price: 12500, rating: 4.95, images: img('udaipur') },
  { id: 5, category: 'omg', location: 'Jaipur, Rajasthan', description: 'Palace turret stay with city views', dates: '1–6 Feb', price: 9800, rating: 4.81, images: img('jaipur') },
  { id: 6, category: 'farms', location: 'Coorg, Karnataka', description: 'Working coffee estate farmstay', dates: '15–20 Dec', price: 5100, rating: 4.9, images: img('coorg') },
  { id: 7, category: 'islands', location: 'Havelock, Andaman', description: 'Island bungalow steps from the sea', dates: '3–8 Mar', price: 11200, rating: 4.93, images: img('andaman') },
  { id: 8, category: 'mansions', location: 'Chettinad, Tamil Nadu', description: 'Restored 19th-century mansion', dates: '10–15 Jan', price: 14000, rating: 4.97, images: img('chettinad') },
  { id: 9, category: 'lakefront', location: 'Nainital, Uttarakhand', description: 'Lakeside cottage with a private deck', dates: '22–27 Dec', price: 6400, rating: 4.85, images: img('nainital') },
  { id: 10, category: 'camping', location: 'Rishikesh, Uttarakhand', description: 'Riverside luxury tents', dates: '2–7 Jan', price: 2800, rating: 4.72, images: img('rishikesh') },
  { id: 11, category: 'countryside', location: 'Wayanad, Kerala', description: 'Quiet plantation retreat', dates: '18–23 Jan', price: 4700, rating: 4.89, images: img('wayanad') },
  { id: 12, category: 'design', location: 'Pondicherry', description: 'Architect-designed courtyard home', dates: '6–11 Feb', price: 7300, rating: 4.91, images: img('pondy') },
  { id: 13, category: 'arctic', location: 'Leh, Ladakh', description: 'Warm stone house in the snow', dates: '9–14 Jan', price: 5600, rating: 4.84, images: img('leh') },
  { id: 14, category: 'tropical', location: 'Alleppey, Kerala', description: 'Backwater villa among coconut palms', dates: '12–17 Feb', price: 6900, rating: 4.94, images: img('alleppey') },
  { id: 15, category: 'treehouses', location: 'Munnar, Kerala', description: 'Treehouse above the tea gardens', dates: '25–30 Dec', price: 5900, rating: 4.87, images: img('munnar') },
  { id: 16, category: 'beach', location: 'Varkala, Kerala', description: 'Cliffside studio with sea breeze', dates: '4–9 Jan', price: 3900, rating: 4.78, images: img('varkala') },
]
export default listings
