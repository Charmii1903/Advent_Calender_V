const entries = [
  ["A Letter From Me", "A little letter, written just for you.", "letter"],
  ["Five Things I Like About You", "Five little reminders of how wonderful you are.", "five"],
  ["My Favourite Memory of Us", "A memory I wish we could relive.", "memory"],
  ["Our Bucket List", "All the things we still have to do together.", "bucket"],
  ["Friendship Vending Machine", "Pick a mood. I have just the thing.", "vending"],
  ["Read This When You Miss Me", "For the days when the distance feels a little too big.", "missMe"],
  ["Our Little Universe", "Find little pieces of us among the stars.", "universe"],
  ["A Certificate For You", "An award for being wonderfully you.", "certificate"],
  ["Aquarium of Compliments", "A tiny underwater world full of lovely things.", "aquarium"],
  ["Friendship Wrapped", "Our friendship, in little moments and big laughs.", "wrapped"],
  ["Fake Award Ceremony", "The very official awards you absolutely deserve.", "awards"],
  ["A Desktop Made for You", "A little digital corner that belongs to you.", "desktop"],
  ["🎤 A SPECIAL MUSICAL PERFORMANCE.","An exclusive song, performed by yours truly ♡", "voice"],
  ["Friendship Bingo", "How many of these sound familiar?", "bingo"],
  ["Things I Never Say Enough", "Little truths I should say more often.", "unsaid"],
  ["Our Memory Photo Gallery", "A little gallery of moments worth keeping.", "gallery"],
  ["Fortune Cookie", "A tiny fortune, made especially for you.", "fortune"],
  ["Friendship Coupon Book", "A few coupons you can redeem with me.", "coupons"],
  ["Spin the Wheel", "Let fate pick your little surprise.", "wheel"],
  ["An Appreciation Letter", "A few things I never want you to forget.", "appreciation"],
  ["Crazy Things We Should Do Together", "A list of fun, chaotic plans for us.", "crazy"],
  ["Christmas Escape Room", "Three clues. One secret message. Can you unlock it?", "escape"]
]

// Door numbers correspond to the actual December dates: December 5–25.
export const surprises = entries.map(([title, subtitle, type], index) => ({
  day: index + 4,
  title,
  subtitle,
  type,
}))
