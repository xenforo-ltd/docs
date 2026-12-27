<?php

namespace XF\Cli\Command;

class AddOnInstall extends AbstractCommand
{
	protected const WHAT = 'checks';

	protected function configure()
	{
		// a comment with ->addOption('ignored') and a brace }
		$this
			->setName('xf:addon-install')
			->setDescription('Installs the add-on\'s files { safely }')
			->addArgument('id', InputArgument::REQUIRED, 'Add-on ID')
			->addOption(
				'force',
				'f',
				InputOption::VALUE_NONE,
				'Skip ' . self::WHAT
			);
	}
}
