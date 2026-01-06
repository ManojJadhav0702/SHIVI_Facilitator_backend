import { Router } from 'express';
import { body } from 'express-validator';
import { ProposalController } from '../controllers/proposal.controller';

const router = Router();
const proposalController = new ProposalController();

const proposalValidation = [
  body('companyName')
    .notEmpty()
    .withMessage('Company name is required')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Company name must be between 2 and 100 characters'),
  body('contactName')
    .notEmpty()
    .withMessage('Contact name is required')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Contact name must be between 2 and 100 characters'),
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Invalid email format')
    .normalizeEmail(),
  body('phone')
    .notEmpty()
    .withMessage('Phone is required')
    .trim()
    .matches(/^[0-9+\-\s()]+$/)
    .withMessage('Invalid phone format'),
  body('serviceType')
    .notEmpty()
    .withMessage('Service type is required')
    .isIn(['workforce', 'infrastructure', 'development', 'other'])
    .withMessage('Invalid service type'),
  body('projectDescription')
    .notEmpty()
    .withMessage('Project description is required')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Project description must be between 10 and 1000 characters')
];

router.post('/', proposalValidation, proposalController.createProposal.bind(proposalController));
router.get('/', proposalController.getAllProposals.bind(proposalController));
router.get('/:id', proposalController.getProposalById.bind(proposalController));
router.delete('/:id', proposalController.deleteProposal.bind(proposalController));

export default router;