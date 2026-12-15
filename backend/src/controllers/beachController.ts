import { Request, Response, NextFunction } from "express";
import { beachService } from "../services/beachService.ts";
import {
  getBeachPhotosByCategory,
  getBeachesResource,
} from "../models/beachesModel";

export const listBeaches = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { id } = req.query;

  try {
    const beachesResource = await getBeachesResource();

    if (id) {
      const beachId = Number(id);
      if (isNaN(beachId)) {
        res.status(400).json({ message: "Invalid beach ID format" });
        return;
      }

      const result = beachService.getBeachByIdWithLatestInspection(
        beachesResource,
        beachId,
      );

      if (!result) {
        res.status(404).json({ message: "Beach not found" });
        return;
      }

      res.status(200).json(result);
      return;
    }

    const result =
      beachService.getSingleBeachListWithLastestInspection(beachesResource);
    res.status(200).json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    res.status(500).json({
      error: "Failed to fetch Toronto beach GeoJSON",
      details: message,
    });
  }
};

export const listLocations = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const beachesResource = await getBeachesResource();
    const result =
      beachService.getLocationListWithLastestInspection(beachesResource);
    res.status(200).json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    res.status(500).json({
      error: "Failed to fetch Toronto beach GeoJSON",
      details: message,
    });
  }
};

export const getBeachPictureByName = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { name } = req.params;

  try {
    // Added 'await' assuming getBeachPhotosByCategory is async
    const photos = await getBeachPhotosByCategory(`Category:${name}`);

    res.status(200).json({
      message: `Fetching picture for beach: ${name}`,
      result: photos,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    res.status(500).json({
      error: `Failed to fetch picture for beach: ${name}`,
      details: message,
    });
  }
};
