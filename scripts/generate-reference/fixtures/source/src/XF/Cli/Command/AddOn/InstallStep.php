<?php

namespace XF\Cli\Command\AddOn;

class InstallStep extends AbstractSetupStep
{
	protected function getStepType()
	{
		return 'install';
	}

	protected function getCommandArguments()
	{
		$this->addArgument(
			'step',
			InputArgument::OPTIONAL,
			'The step number to run.'
		);
	}
}
