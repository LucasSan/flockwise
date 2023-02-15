import { Injectable } from '@nestjs/common';
import { ItemCompetencesService } from '../item-competences/item-competences.service';

@Injectable()
export class ScoreService {
  constructor(
    private readonly itemCompetencesService: ItemCompetencesService,
  ) {}

  async generatePartialScore(itemCompeteceId: number, score: number) {
    const itemCompetenceDetail = await this.itemCompetencesService.findOne(
      itemCompeteceId,
    );
    return (score * itemCompetenceDetail.weight) / 100;
  }

  // async processPartialScore(evaluationId: number) {
  //   const itemCompetences =
  //     await this.evaluationService.findItemCompetencesByEvaluationId(
  //       evaluationId,
  //     );

  //   const partialScores = [];
  //   for (const itemCompetence of itemCompetences) {
  //     const itemCompetenceDetail = await this.itemCompetencesService.findOne(
  //       itemCompetence.itemCompetenceId,
  //     );
  //     const score = itemCompetence.score;
  //     const weight = itemCompetenceDetail.weight;
  //     const partialScore = (score * weight) / 100;
  //     partialScores.push(
  //       this.evaluationItemCompetencesService.update(itemCompetence.id, {
  //         partialScore,
  //       }),
  //     );
  //   }

  //   await Promise.allSettled(partialScores);
  // }
}
