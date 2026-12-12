
Blocks.deepwater.drownTime = 0;


Events.on(ClientLoadEvent, () => {
	const SerpuloDimensionalLandingPad = Vars.content.block("anser-serpulo-SerpuloDimensionalLandingPad");
	SerpuloDimensionalLandingPad.fullIcon = SerpuloDimensionalLandingPad.uiIcon = SerpuloDimensionalLandingPad.region;
});
