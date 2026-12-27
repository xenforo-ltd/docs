<?php

namespace XF\Mvc\Entity;

abstract class Entity implements \ArrayAccess
{
	public const REQUIRES_DECODING = 0x10000;

	public const INT                   =  0x0001;
	public const BOOL                  = 0x10004;

	// A general purpose list.
	// Not for entities.
	public const LIST_ARRAY            = 0x10013;

	/** @deprecated - use JSON_ARRAY instead  */
	public const SERIALIZED_ARRAY      = 0x10008;

	public const TO_ONE  = 1;
	public const VERBOSITY_QUIET = 0;
}
