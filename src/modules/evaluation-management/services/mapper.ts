export function formatEvaluationManagement(element) {
  if (!element) return;

  const result = {
    id: element.id,
    name: element.name,
    role: element.roles.name,
    leader: {
      id: element.userLeaders[0]?.leader.id,
      name: element.userLeaders[0]?.leader.name,
      role: element.userLeaders[0]?.leader.roles.name,
    },
    pairs: element.userPairs.map((item) => {
      return {
        id: item.pair.id,
        name: item.pair.name,
      };
    }),
  };

  return result;
}
