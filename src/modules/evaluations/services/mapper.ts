export function formatEvaluation(element) {
  if (!element) return null;
  const result = [];
  for (let j = 0; j < element.evaluationItemCompetences.length; j++) {
    const itemCompetenceModel = element.evaluationItemCompetences[j];
    const competenceModel = itemCompetenceModel.itemCompetence.competence;
    const scoreRangeModel = itemCompetenceModel.scoreRange;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { competence: excludeCompetenceModel, ...restItemCompetence } =
      itemCompetenceModel.itemCompetence;
    competenceModel.itemCompetences = [
      {
        ...restItemCompetence,
        scoreByEvaluatorType: {
          score: scoreRangeModel,
        },
        score: scoreRangeModel,
      },
    ];

    const indexResult = result.findIndex(
      (item) => item.id === competenceModel.id,
    );
    if (indexResult !== -1) {
      result[indexResult].itemCompetences.push({
        ...restItemCompetence,
        scoreByEvaluatorType: {
          score: scoreRangeModel,
        },
        score: scoreRangeModel,
      });
    } else {
      result.push(competenceModel);
    }
  }
  delete element.evaluationItemCompetences;
  element.competence = result;
  return element;
}
