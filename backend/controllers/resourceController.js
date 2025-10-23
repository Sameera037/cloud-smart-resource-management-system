let resources = [];

const getResources = (req, res) => {
  res.json(resources);
};

const addResource = (req, res) => {
  const { cpu, ram, disk } = req.body;
  resources.push({ cpu, ram, disk, time: new Date() });
  res.json({ message: 'Resource added successfully' });
};

module.exports = { getResources, addResource };