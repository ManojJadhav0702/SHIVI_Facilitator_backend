import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { ProposalModel } from '../models/proposal.model';
import { EmailService } from '../services/email.service';
import { ApiResponse, Proposal } from '../types';

const proposalModel = new ProposalModel();
const emailService = new EmailService();

export class ProposalController {
  async createProposal(
    req: Request,
    res: Response<ApiResponse<Proposal>>,
    next: NextFunction
  ): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          error: errors.array()[0].msg
        });
        return;
      }

      const proposalData = req.body;
      const proposal = proposalModel.create(proposalData);

      // Send email notification (async, non-blocking)
      emailService.sendProposalNotification(proposal).catch(err => {
        console.error('Email sending failed:', err);
      });

      res.status(201).json({
        success: true,
        message: 'Proposal submitted successfully',
        data: proposal
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllProposals(
    req: Request,
    res: Response<ApiResponse<Proposal[]>>,
    next: NextFunction
  ): Promise<void> {
    try {
      const proposals = proposalModel.findAll();
      res.json({
        success: true,
        data: proposals
      });
    } catch (error) {
      next(error);
    }
  }

  async getProposalById(
    req: Request,
    res: Response<ApiResponse<Proposal>>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = req.params;
      const proposal = proposalModel.findById(id);

      if (!proposal) {
        res.status(404).json({
          success: false,
          message: 'Proposal not found'
        });
        return;
      }

      res.json({
        success: true,
        data: proposal
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteProposal(
    req: Request,
    res: Response<ApiResponse<null>>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = req.params;
      const deleted = proposalModel.delete(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Proposal not found'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Proposal deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }
}