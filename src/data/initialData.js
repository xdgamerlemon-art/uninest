export const initialData = {
  users: [
    { id: 'u-admin', name: 'Amina Hassan', email: 'admin@uninest.com', password: 'Admin123!', role: 'admin', createdAt: '2025-08-12T09:00:00.000Z' },
    { id: 'u-student', name: 'Jordan Lee', email: 'student@uninest.com', password: 'Student123!', role: 'student', createdAt: '2025-09-03T10:30:00.000Z' },
    { id: 'u-3', name: 'Maya Thompson', email: 'maya@uninest.com', password: 'Student123!', role: 'student', createdAt: '2025-10-14T14:20:00.000Z' },
  ],
  categories: [
    { id: 'c-academic', name: 'Academic', description: 'Tutoring, research and study support' },
    { id: 'c-career', name: 'Career', description: 'Jobs, mentoring and internships' },
    { id: 'c-wellness', name: 'Wellness', description: 'Health, wellbeing and campus support' },
    { id: 'c-community', name: 'Community', description: 'Clubs, events and student life' },
  ],
  services: [
    { id: 's-1', name: 'Peer Tutoring', description: 'Get one-to-one help from trained student tutors across popular courses.', categoryId: 'c-academic', status: 'Available', icon: 'School', createdAt: '2026-09-12T09:00:00.000Z', featured: true },
    { id: 's-2', name: 'Career Mentoring', description: 'Meet experienced mentors and prepare for your next opportunity.', categoryId: 'c-career', status: 'Available', icon: 'Work', createdAt: '2026-10-08T09:00:00.000Z', featured: true },
    { id: 's-3', name: 'Wellness Check-in', description: 'Confidential guidance and resources for a healthier student life.', categoryId: 'c-wellness', status: 'Available', icon: 'Favorite', createdAt: '2026-08-20T09:00:00.000Z', featured: true },
    { id: 's-4', name: 'Student Club Fair', description: 'Discover communities, new interests and campus-wide activities.', categoryId: 'c-community', status: 'Upcoming', icon: 'Groups', createdAt: '2026-11-03T09:00:00.000Z', featured: true },
  ],
  messages: [
    { id: 'm-1', userId: 'u-student', subject: 'Tutoring session request', content: 'Could you help me book a peer tutoring session for algorithms?', status: 'Replied', adminReply: 'Absolutely! We reserved a Wednesday 4 PM slot for you.', createdAt: '2026-11-22T12:00:00.000Z' },
    { id: 'm-2', userId: 'u-3', subject: 'Club society details', content: 'Where can I find the next robotics society meeting?', status: 'Pending', adminReply: '', createdAt: '2026-11-24T15:30:00.000Z' },
  ],
  reviews: [
    { id: 'r-1', userId: 'u-student', rating: 5, comment: 'I found a tutoring session quickly and knew exactly what to expect. The booking details were easy to follow.', status: 'Approved', createdAt: '2026-11-18T11:00:00.000Z' },
    { id: 'r-2', userId: 'u-3', rating: 5, comment: 'It is useful to see clubs and campus support in one place. I found the robotics meeting without having to ask around.', status: 'Approved', createdAt: '2026-11-20T10:00:00.000Z' },
  ],
  activities: [
    { id: 'a-1', action: 'Review approved', description: 'A community review was published.', createdAt: '2026-11-20T10:10:00.000Z' },
    { id: 'a-2', action: 'User joined', description: 'Maya Thompson joined UniNest.', createdAt: '2025-10-14T14:20:00.000Z' },
  ],
  favorites: [],
};
