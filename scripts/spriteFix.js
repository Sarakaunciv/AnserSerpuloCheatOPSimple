
Blocks.deepwater.drownTime = 0;


Events.on(ClientLoadEvent, () => {
	const SerpuloDimensionalLandingPad = Vars.content.block("anser-SerpuloDimensionalLandingPad");
	SerpuloDimensionalLandingPad.fullIcon = SerpuloDimensionalLandingPad.uiIcon = SerpuloDimensionalLandingPad.region;
});
