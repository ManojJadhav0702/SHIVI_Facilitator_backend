import { Proposal } from '../types';

export class ProposalModel {
  private proposals: Proposal[] = [];

  create(proposal: Omit<Proposal, 'id' | 'createdAt'>): Proposal {
    const newProposal: Proposal = {
      ...proposal,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    this.proposals.push(newProposal);
    return newProposal;
  }

  findAll(): Proposal[] {
    return this.proposals;
  }

  findById(id: string): Proposal | undefined {
    return this.proposals.find(p => p.id === id);
  }

  delete(id: string): boolean {
    const index = this.proposals.findIndex(p => p.id === id);
    if (index !== -1) {
      this.proposals.splice(index, 1);
      return true;
    }
    return false;
  }
}