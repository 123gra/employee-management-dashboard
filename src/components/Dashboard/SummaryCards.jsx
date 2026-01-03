const SummaryCards = ({ employees }) => {
  const total = employees.length;
  const active = employees.filter((e) => e.active).length;
  const inactive = total - active;

  return (
    <>
      <div>Total: {total}</div>
      <div>Active: {active}</div>
      <div>Inactive: {inactive}</div>
    </>
  );
};

export default SummaryCards;
