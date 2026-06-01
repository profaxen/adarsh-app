import { collection, getDocs, doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';
import { PROJECTS, SKILLS, PROFILE } from '../data/data';

export const PortfolioService = {
  // Fetch all projects
  async getProjects() {
    try {
      const projectsCol = collection(db, 'projects');
      const projectSnapshot = await getDocs(projectsCol);
      const projectList = projectSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      return projectList.length > 0 ? projectList : PROJECTS;
    } catch (error) {
      console.log('Firebase Error (Projects): Falling back to static data');
      return PROJECTS;
    }
  },

  // Fetch profile info
  async getProfile() {
    try {
      const profileDoc = doc(db, 'config', 'profile');
      const profileSnapshot = await getDoc(profileDoc);
      if (profileSnapshot.exists()) {
        return { ...PROFILE, ...profileSnapshot.data() };
      }
      return PROFILE;
    } catch (error) {
      console.log('Firebase Error (Profile): Falling back to static data');
      return PROFILE;
    }
  },

  // Track an analytic event
  async trackView(type: 'profile' | 'project' | 'resume', targetId?: string) {
    try {
      const analyticsDoc = doc(db, 'analytics', type);
      // Logic to increment view count in Firestore
      // await updateDoc(analyticsDoc, { views: increment(1) });
      console.log(`Analytics: Tracked ${type} view ${targetId ? `for ${targetId}` : ''}`);
    } catch (error) {
      // Silent error for analytics
    }
  }
};
