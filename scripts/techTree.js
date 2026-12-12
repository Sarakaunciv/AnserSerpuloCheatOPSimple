
function cloneTechNode(node, parent)
{
	const clone = new TechTree.TechNode(parent, node.content, node.requirements);
	
	clone.objectives.addAll(node.objectives);
	
	// node.content.shownPlanets.add(Vars.content.planet("erekir"));
	
	node.children.each(child => {
		cloneTechNode(child, clone);
	});
	
	return clone;
}

Events.on(ClientLoadEvent, () => {
	const SilicanDuplicator = Vars.content.block("anser-serpulo-SilicanDuplicator");
	
	const nodeCoreBastion = TechTree.all.find(node => node.content == Blocks.coreBastion);
	
	const nodeSilicanDuplicator = TechTree.all.find(node => node.content == SilicanDuplicator);
	
	cloneTechNode(nodeSilicanDuplicator, nodeCoreBastion);
});
