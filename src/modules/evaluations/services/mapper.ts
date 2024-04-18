export function formatEvaluation(element) {
  if (!element) return null;
  const result = [];
  const finalScoreByCompetence = {
    competenceId: 0,
    scoreItem: 0,
    weightItem: 0,
  };
  for (let j = 0; j < element.evaluationItemCompetences.length; j++) {
    const itemCompetenceModel = element.evaluationItemCompetences[j];
    const itemCompetence = itemCompetenceModel.itemCompetence;
    const competenceModel = itemCompetence.competence;
    const scoreRangeModel = itemCompetenceModel.scoreRange;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { competence: excludeCompetenceModel, ...restItemCompetence } =
      itemCompetence;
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

    const finalScorePerItemCompetence = Number(
      itemCompetenceModel.finalScorePerItemCompetence,
    );
    const finalWeight = Number(itemCompetence.finalWeight);

    if (
      (finalScoreByCompetence.competenceId !== 0 &&
        finalScoreByCompetence.competenceId !== competenceModel.id) ||
      j === element.evaluationItemCompetences.length - 1
    ) {
      result.find(
        (competenceId) =>
          competenceId.id === finalScoreByCompetence.competenceId,
      ).finalScoreByCompetence =
        finalScoreByCompetence.scoreItem / finalScoreByCompetence.weightItem;
      finalScoreByCompetence.competenceId = competenceModel.id;
      finalScoreByCompetence.scoreItem =
        finalScorePerItemCompetence * finalWeight;
      finalScoreByCompetence.weightItem = finalWeight;
    } else {
      finalScoreByCompetence.competenceId = competenceModel.id;
      finalScoreByCompetence.scoreItem +=
        finalScorePerItemCompetence * finalWeight;
      finalScoreByCompetence.weightItem += finalWeight;
    }
  }

  delete element.evaluationItemCompetences;
  element.competence = result;
  return element;
}
