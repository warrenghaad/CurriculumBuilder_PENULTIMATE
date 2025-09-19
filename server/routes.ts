import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // ===== CULTURAL PERIODS =====
  app.get('/api/periods', async (req, res) => {
    try {
      const periods = await storage.getAllCulturalPeriods();
      res.json(periods);
    } catch (error) {
      console.error('Error fetching cultural periods:', error);
      res.status(500).json({ error: 'Failed to fetch cultural periods' });
    }
  });

  app.get('/api/periods/:id', async (req, res) => {
    try {
      const period = await storage.getCulturalPeriodById(req.params.id);
      if (!period) {
        return res.status(404).json({ error: 'Cultural period not found' });
      }
      res.json(period);
    } catch (error) {
      console.error('Error fetching cultural period:', error);
      res.status(500).json({ error: 'Failed to fetch cultural period' });
    }
  });

  // ===== MATERIAL CULTURE & ARTIFACTS =====
  app.get('/api/material-culture', async (req, res) => {
    try {
      const { periodId, type, spatialComplexity } = req.query;
      const materials = await storage.getMaterialCulture({
        periodId: periodId as string,
        type: type as string,
        spatialComplexity: spatialComplexity ? parseInt(spatialComplexity as string) : undefined
      });
      res.json(materials);
    } catch (error) {
      console.error('Error fetching material culture:', error);
      res.status(500).json({ error: 'Failed to fetch material culture' });
    }
  });

  app.get('/api/material-culture/:id', async (req, res) => {
    try {
      const material = await storage.getMaterialCultureById(parseInt(req.params.id));
      if (!material) {
        return res.status(404).json({ error: 'Material culture item not found' });
      }
      res.json(material);
    } catch (error) {
      console.error('Error fetching material culture item:', error);
      res.status(500).json({ error: 'Failed to fetch material culture item' });
    }
  });

  // ===== LESSONS & CURRICULUM =====
  app.get('/api/lessons', async (req, res) => {
    try {
      const { grade, periodId, spatialComplexity } = req.query;
      const lessons = await storage.getLessons({
        gradeLevel: grade as string,
        periodId: periodId as string,
        spatialComplexity: spatialComplexity ? parseInt(spatialComplexity as string) : undefined
      });
      res.json(lessons);
    } catch (error) {
      console.error('Error fetching lessons:', error);
      res.status(500).json({ error: 'Failed to fetch lessons' });
    }
  });

  app.get('/api/lessons/:id', async (req, res) => {
    try {
      const lesson = await storage.getLessonById(parseInt(req.params.id));
      if (!lesson) {
        return res.status(404).json({ error: 'Lesson not found' });
      }
      res.json(lesson);
    } catch (error) {
      console.error('Error fetching lesson:', error);
      res.status(500).json({ error: 'Failed to fetch lesson' });
    }
  });

  // ===== ENHANCED MYTHS & STORIES SYSTEM =====
  // Get myths with enhanced filtering for the Tree of Patterns metaphor
  app.get('/api/myths', async (req, res) => {
    try {
      const { periodId, spatialComplexity, archetype, mathematicalTheme, gradeLevel } = req.query;
      const myths = await storage.getMyths({
        periodId: periodId as string,
        spatialComplexity: spatialComplexity ? parseInt(spatialComplexity as string) : undefined,
        archetype: archetype as string,
        mathematicalTheme: mathematicalTheme as string,
        gradeLevel: gradeLevel as string
      });
      res.json(myths);
    } catch (error) {
      console.error('Error fetching myths:', error);
      res.status(500).json({ error: 'Failed to fetch myths' });
    }
  });

  // Get single myth with all related data (motifs, connections, artifacts)
  app.get('/api/myths/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const myth = await storage.getMythById(id);
      
      if (!myth) {
        return res.status(404).json({ error: 'Myth not found' });
      }

      // Enrich myth with related data for Tree of Patterns visualization
      const motifs = await storage.getMythMotifs(id);
      const connections = await storage.getMythConnections(id);
      const materialCulture = await storage.getMythMaterialCulture(id);

      res.json({
        ...myth,
        motifs,
        connections,
        relatedArtifacts: materialCulture
      });
    } catch (error) {
      console.error('Error fetching myth:', error);
      res.status(500).json({ error: 'Failed to fetch myth' });
    }
  });

  // ===== UNIVERSAL MOTIFS =====
  // Get all universal motifs that connect across civilizations
  app.get('/api/motifs', async (req, res) => {
    try {
      const motifs = await storage.getMotifs();
      res.json(motifs);
    } catch (error) {
      console.error('Error fetching motifs:', error);
      res.status(500).json({ error: 'Failed to fetch motifs' });
    }
  });

  // Get single motif with its geometric and mathematical details
  app.get('/api/motifs/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const motif = await storage.getMotifById(id);
      
      if (!motif) {
        return res.status(404).json({ error: 'Motif not found' });
      }

      res.json(motif);
    } catch (error) {
      console.error('Error fetching motif:', error);
      res.status(500).json({ error: 'Failed to fetch motif' });
    }
  });

  // ===== NARRATIVE ARCS (Tree Branches) =====
  // Get all narrative arcs showing civilization evolution paths
  app.get('/api/narrative-arcs', async (req, res) => {
    try {
      const arcs = await storage.getNarrativeArcs();
      res.json(arcs);
    } catch (error) {
      console.error('Error fetching narrative arcs:', error);
      res.status(500).json({ error: 'Failed to fetch narrative arcs' });
    }
  });

  // Get single narrative arc with ordered myth nodes for progression visualization
  app.get('/api/narrative-arcs/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const arc = await storage.getNarrativeArcById(id);
      
      if (!arc) {
        return res.status(404).json({ error: 'Narrative arc not found' });
      }

      const mythNodes = await storage.getArcMythNodes(id);
      
      res.json({
        ...arc,
        mythNodes
      });
    } catch (error) {
      console.error('Error fetching narrative arc:', error);
      res.status(500).json({ error: 'Failed to fetch narrative arc' });
    }
  });

  // ===== SPATIAL COMPLEXITY LEVELS =====
  app.get('/api/spatial-complexity', async (req, res) => {
    try {
      const levels = await storage.getSpatialComplexityLevels();
      res.json(levels);
    } catch (error) {
      console.error('Error fetching spatial complexity levels:', error);
      res.status(500).json({ error: 'Failed to fetch spatial complexity levels' });
    }
  });

  // ===== RPG SYSTEM =====
  app.get('/api/achievements', async (req, res) => {
    try {
      const achievements = await storage.getAchievements();
      res.json(achievements);
    } catch (error) {
      console.error('Error fetching achievements:', error);
      res.status(500).json({ error: 'Failed to fetch achievements' });
    }
  });

  // ===== PROGRESS TRACKING ENDPOINTS =====
  
  // Update student progress
  app.post('/api/progress/update', async (req, res) => {
    try {
      const { userId, ...progressData } = req.body;
      
      if (!userId) {
        return res.status(400).json({ error: 'userId is required' });
      }
      
      const updatedProgress = await storage.saveStudentProgress(userId, progressData);
      res.json(updatedProgress);
    } catch (error) {
      console.error('Error updating student progress:', error);
      res.status(500).json({ error: 'Failed to update progress' });
    }
  });

  // Get student progress
  app.get('/api/progress/:studentId', async (req, res) => {
    try {
      const studentId = parseInt(req.params.studentId);
      
      if (isNaN(studentId)) {
        return res.status(400).json({ error: 'Invalid student ID' });
      }
      
      const progress = await storage.getStudentProgress(studentId);
      res.json(progress);
    } catch (error) {
      console.error('Error fetching student progress:', error);
      res.status(500).json({ error: 'Failed to fetch student progress' });
    }
  });

  // Submit assessment
  app.post('/api/assessment/submit', async (req, res) => {
    try {
      const assessmentData = req.body;
      
      if (!assessmentData.userId || !assessmentData.assessmentType) {
        return res.status(400).json({ error: 'userId and assessmentType are required' });
      }
      
      // Calculate percentage score if not provided
      if (assessmentData.totalScore !== undefined && assessmentData.maxScore !== undefined) {
        assessmentData.percentageScore = (assessmentData.totalScore / assessmentData.maxScore) * 100;
      }
      
      const assessment = await storage.recordAssessment(assessmentData);
      
      // Update student progress XP if score is good
      if (assessmentData.percentageScore >= 70) {
        const xpGained = Math.floor(assessmentData.percentageScore);
        const progress = await storage.getStudentProgress(assessmentData.userId);
        await storage.saveStudentProgress(assessmentData.userId, {
          totalXp: progress.totalXp + xpGained,
          currentLevel: Math.floor((progress.totalXp + xpGained) / 100) + 1
        });
      }
      
      res.json(assessment);
    } catch (error) {
      console.error('Error submitting assessment:', error);
      res.status(500).json({ error: 'Failed to submit assessment' });
    }
  });

  // Get assessments for a student
  app.get('/api/assessments/:studentId', async (req, res) => {
    try {
      const studentId = parseInt(req.params.studentId);
      const { lessonId, type } = req.query;
      
      if (isNaN(studentId)) {
        return res.status(400).json({ error: 'Invalid student ID' });
      }
      
      const filters: any = {};
      if (lessonId) filters.lessonId = parseInt(lessonId as string);
      if (type) filters.type = type as string;
      
      const assessments = await storage.getAssessments(studentId, filters);
      res.json(assessments);
    } catch (error) {
      console.error('Error fetching assessments:', error);
      res.status(500).json({ error: 'Failed to fetch assessments' });
    }
  });

  // Get badges earned by student
  app.get('/api/badges/:studentId', async (req, res) => {
    try {
      const studentId = parseInt(req.params.studentId);
      
      if (isNaN(studentId)) {
        return res.status(400).json({ error: 'Invalid student ID' });
      }
      
      const badges = await storage.getBadgesEarned(studentId);
      res.json(badges);
    } catch (error) {
      console.error('Error fetching badges:', error);
      res.status(500).json({ error: 'Failed to fetch badges' });
    }
  });

  // Award badge to student
  app.post('/api/badges/award', async (req, res) => {
    try {
      const { userId, ...badgeData } = req.body;
      
      if (!userId || !badgeData.badgeId || !badgeData.badgeName) {
        return res.status(400).json({ error: 'userId, badgeId, and badgeName are required' });
      }
      
      const badge = await storage.awardBadge(userId, badgeData);
      res.json(badge);
    } catch (error) {
      console.error('Error awarding badge:', error);
      res.status(500).json({ error: 'Failed to award badge' });
    }
  });

  // Get student analytics
  app.get('/api/analytics/:studentId', async (req, res) => {
    try {
      const studentId = parseInt(req.params.studentId);
      
      if (isNaN(studentId)) {
        return res.status(400).json({ error: 'Invalid student ID' });
      }
      
      const analytics = await storage.getStudentAnalytics(studentId);
      res.json(analytics);
    } catch (error) {
      console.error('Error fetching student analytics:', error);
      res.status(500).json({ error: 'Failed to fetch analytics' });
    }
  });

  // Update skill mastery
  app.post('/api/skills/update', async (req, res) => {
    try {
      const { userId, skillName, ...masteryData } = req.body;
      
      if (!userId || !skillName) {
        return res.status(400).json({ error: 'userId and skillName are required' });
      }
      
      const skill = await storage.updateSkillMastery(userId, skillName, masteryData);
      res.json(skill);
    } catch (error) {
      console.error('Error updating skill mastery:', error);
      res.status(500).json({ error: 'Failed to update skill mastery' });
    }
  });

  // Get skill mastery for student
  app.get('/api/skills/:studentId', async (req, res) => {
    try {
      const studentId = parseInt(req.params.studentId);
      const { skillName } = req.query;
      
      if (isNaN(studentId)) {
        return res.status(400).json({ error: 'Invalid student ID' });
      }
      
      const skills = await storage.getSkillMastery(studentId, skillName as string);
      res.json(skills);
    } catch (error) {
      console.error('Error fetching skill mastery:', error);
      res.status(500).json({ error: 'Failed to fetch skill mastery' });
    }
  });

  // Track learning interaction
  app.post('/api/trajectory/track', async (req, res) => {
    try {
      const trajectoryData = req.body;
      
      if (!trajectoryData.userId || !trajectoryData.interactionType) {
        return res.status(400).json({ error: 'userId and interactionType are required' });
      }
      
      const interaction = await storage.trackLearningInteraction(trajectoryData);
      res.json(interaction);
    } catch (error) {
      console.error('Error tracking interaction:', error);
      res.status(500).json({ error: 'Failed to track interaction' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
