


const scriptsInEvents = {

	async Crazygames_Event1_Act2(runtime, localVars)
	{
		await crazysdk.displayAd('midgame');
	},

	async Crazygames_Event5_Act1(runtime, localVars)
	{
		crazysdk.gameplayStart();
	}

};

self.C3.ScriptsInEvents = scriptsInEvents;

