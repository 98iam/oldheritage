// Video Details Data - Extended information for each video
// This is the JSON file approach - easy to edit and maintain

export interface VideoDetail {
  videoId: string;
  fullTitle: string;
  introduction: string;
  history: string;
  architecture: string;
  location: {
    address: string;
    nearestTransport: string;
    bestTimeToVisit: string;
  };
  visitorInfo: string;
  images?: string[];
  tags: string[];
}

export const videoDetails: Record<string, VideoDetail> = {
  'nF69hz0p5sA': {
    videoId: 'nF69hz0p5sA',
    fullTitle: 'Malik Sarang Masjid (Mosque of Malik Sarang)',
    introduction: 'The Malik Sarang Masjid, also known as the Queen\'s Mosque or Sarangpur Mosque, is a quintessential example of the architectural splendor of the Gujarat Sultanate. Standing amidst the bustling activity of the Sarangpur area, this mosque is a testament to the era when Ahmedabad was rising as a center of trade and culture in western India. It is one of the protected monuments under the Archaeological Survey of India (ASI).',
    history: 'The mosque was built in the 1520s (specifically attributed to around 1530 AD) by Malik Sarang, a noble at the court of Sultan Mahmud Begada. Malik Sarang was a Governor holding the title of Kiwan-ul-Mulk. He founded the Sarangpur suburb of Ahmedabad. The mosque was constructed during a time when the region\'s architecture was transitioning, solidifying the distinct "Indo-Islamic" style that Gujarat is famous for.',
    architecture: `The Malik Sarang Masjid is renowned for its imposing size and intricate craftsmanship. It follows the traditional trabeated style (using beams and lintels) fused with Islamic arches.

**The Facade:** The mosque features five majestic arched entrances. The central arch is significantly wider and higher than the flanking ones, creating a visual hierarchy.

**The Minarets:** Originally, the mosque possessed two towering minarets at the ends of the façade. However, like many monuments in Ahmedabad, the upper shafts of these minarets were lost, likely due to the devastating earthquake of 1819 or subsequent tremors. Today, only the massive, intricately carved bases remain. These bases are masterpieces of stone carving, depicting floral motifs and geometric patterns.

**The Interior:** The prayer hall is a forest of pillars. The roof is supported by these carved columns, which are derived from Hindu temple architecture, topped with corbeled domes. There are five large domes corresponding to the five arched entrances.

**The Mausoleum:** Opposite the mosque stands the tomb (Maqbara) of Malik Sarang. It is a pillared hall covered by a flat roof, reflecting a simpler style compared to the grandeur of the mosque.`,
    location: {
      address: 'Sarangpur, near the Sarangpur Gate (Darwaza), Old City, Ahmedabad, Gujarat',
      nearestTransport: 'The mosque is easily accessible by auto-rickshaw or taxi from the Kalupur Railway Station (approx. 2 km away)',
      bestTimeToVisit: 'Early morning to avoid the heavy traffic of the Sarangpur market and to see the stone carvings in good light'
    },
    visitorInfo: 'This site is perfect for architecture students and history buffs. While it is an active place of worship, visitors are generally welcomed outside of prayer times. Men are usually allowed inside the main hall, while women may have restricted access depending on the caretakers, often viewing from the courtyard.',
    tags: ['mosque', 'ahmedabad', 'gujarat-sultanate', '16th-century', 'indoislamic']
  },
  
  // Template for adding more videos - just copy and fill:
  // 'VIDEO_ID_HERE': {
  //   videoId: 'VIDEO_ID_HERE',
  //   fullTitle: 'Full Title Here',
  //   introduction: 'Introduction text...',
  //   history: 'History text...',
  //   architecture: 'Architecture text...',
  //   location: {
  //     address: 'Full address...',
  //     nearestTransport: 'How to reach...',
  //     bestTimeToVisit: 'Best time...'
  //   },
  //   visitorInfo: 'Visitor information...',
  //   tags: ['tag1', 'tag2', 'tag3']
  // }
};

// Helper function to get video details
export const getVideoDetail = (videoId: string): VideoDetail | undefined => {
  return videoDetails[videoId];
};

// Check if video has extended details
export const hasVideoDetail = (videoId: string): boolean => {
  return videoId in videoDetails;
};
