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

  // ===== MYTHS & STORIES =====
  app.get('/api/myths', async (req, res) => {
    try {
      const { periodId, spatialComplexity } = req.query;
      const myths = await storage.getMyths({
        periodId: periodId as string,
        spatialComplexity: spatialComplexity ? parseInt(spatialComplexity as string) : undefined
      });
      res.json(myths);
    } catch (error) {
      console.error('Error fetching myths:', error);
      res.status(500).json({ error: 'Failed to fetch myths' });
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

  const httpServer = createServer(app);

  return httpServer;
}
